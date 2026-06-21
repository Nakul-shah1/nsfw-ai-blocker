/**
 * WebGPU Utility Module
 * Provides GPU acceleration for image processing
 */

class WebGPUAccelerator {
  constructor() {
    this.device = null;
    this.queue = null;
    this.supported = false;
    this.initialized = false;
  }

  /**
   * Check if WebGPU is supported
   */
  static async isSupported() {
    try {
      if (!navigator.gpu) return false;
      const adapter = await navigator.gpu.requestAdapter();
      return adapter !== null;
    } catch {
      return false;
    }
  }

  /**
   * Initialize WebGPU device
   */
  async init() {
    try {
      if (!navigator.gpu) {
        console.log('[WebGPU] Not supported, falling back to WebGL');
        return false;
      }

      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) {
        console.log('[WebGPU] No adapter found, falling back to WebGL');
        return false;
      }

      this.device = await adapter.createDevice();
      this.queue = this.device.queue;
      this.supported = true;
      this.initialized = true;

      console.log('[WebGPU] Initialized successfully');
      console.log('[WebGPU] Device:', this.device.label || 'Unknown');
      console.log('[WebGPU] Limits:', this.device.limits);

      return true;
    } catch (error) {
      console.error('[WebGPU] Initialization failed:', error);
      return false;
    }
  }

  /**
   * Convert image to texture
   */
  async imageToTexture(imageElement) {
    if (!this.device) return null;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = imageElement.naturalWidth || imageElement.width || 512;
      canvas.height = imageElement.naturalHeight || imageElement.height || 512;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(imageElement, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = new Uint8Array(imageData.data);

      // Create texture
      const texture = this.device.createTexture({
        size: { width: canvas.width, height: canvas.height },
        format: 'rgba8unorm',
        usage: GPUTextureUsage.TEXTURE_BINDING |
               GPUTextureUsage.COPY_DST |
               GPUTextureUsage.RENDER_ATTACHMENT
      });

      this.queue.writeTexture(
        { texture },
        data,
        { bytesPerRow: canvas.width * 4 },
        { width: canvas.width, height: canvas.height }
      );

      return texture;
    } catch (error) {
      console.error('[WebGPU] Image to texture conversion failed:', error);
      return null;
    }
  }

  /**
   * Apply blur filter
   */
  async applyBlur(imageElement, blurRadius = 20) {
    if (!this.device) return imageElement;

    try {
      const texture = await this.imageToTexture(imageElement);
      if (!texture) return imageElement;

      // Simplified blur - in production, use proper compute shader
      // This is a placeholder for the actual WebGPU implementation
      const blurStrength = Math.min(blurRadius / 100, 1);
      imageElement.style.filter = `blur(${blurRadius}px)`;
      imageElement.style.opacity = (1 - blurStrength * 0.5).toString();

      return imageElement;
    } catch (error) {
      console.error('[WebGPU] Blur failed:', error);
      return imageElement;
    }
  }

  /**
   * Get GPU info
   */
  async getInfo() {
    if (!this.device) {
      return { supported: false, message: 'WebGPU not initialized' };
    }

    try {
      const adapter = await navigator.gpu.requestAdapter();
      const info = await adapter.requestAdapterInfo();

      return {
        supported: true,
        device: this.device.label || 'Unknown',
        vendor: info.vendor || 'Unknown',
        architecture: info.architecture || 'Unknown',
        limits: this.device.limits
      };
    } catch (error) {
      return { supported: false, error: error.message };
    }
  }

  /**
   * Release GPU resources
   */
  cleanup() {
    if (this.device) {
      this.device.destroy();
      this.device = null;
      this.queue = null;
      this.initialized = false;
    }
  }
}

// Export for use in content script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = WebGPUAccelerator;
}
