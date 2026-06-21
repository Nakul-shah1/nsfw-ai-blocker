/**
 * Content Script
 * Runs on web pages and handles content filtering
 */

let classifier = null;
let settings = {};
let isEnabled = true;

// Initialize content script
async function init() {
  // Check if extension is enabled
  const enabledStatus = await chrome.runtime.sendMessage({ action: 'checkEnabled' });
  isEnabled = enabledStatus.enabled;

  if (!isEnabled) return;

  // Check if domain is whitelisted
  const whitelistStatus = await chrome.runtime.sendMessage({ action: 'isWhitelisted' });
  if (whitelistStatus.whitelisted) return;

  // Get settings
  const sensitivityResponse = await chrome.runtime.sendMessage({ action: 'checkSensitivity' });
  settings = sensitivityResponse;

  // Get keyword blocklist
  const keywordResponse = await chrome.runtime.sendMessage({ action: 'checkKeywordBlocklist' });
  const keywords = keywordResponse.keywords || [];

  // Check keyword-based blocking
  if (shouldBlockByKeyword(keywords)) {
    blockPage();
    return;
  }

  // Initialize ML classifier
  classifier = new MLClassifier();
  await classifier.init();

  // Process existing images and videos
  processAllContent();

  // Listen for dynamically added content
  observeNewContent();
}

/**
 * Check if page should be blocked by keywords
 */
function shouldBlockByKeyword(keywords) {
  if (keywords.length === 0) return false;

  const pageText = document.body.innerText.toLowerCase();
  const url = window.location.href.toLowerCase();
  const title = document.title.toLowerCase();

  return keywords.some(keyword => {
    const lowerKeyword = keyword.toLowerCase();
    return pageText.includes(lowerKeyword) || 
           url.includes(lowerKeyword) || 
           title.includes(lowerKeyword);
  });
}

/**
 * Block entire page
 */
function blockPage() {
  document.documentElement.innerHTML = `
    <div style="
      width: 100%;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: white;
      text-align: center;
    ">
      <div style="padding: 40px;">
        <h1 style="font-size: 48px; margin: 0 0 20px 0;">🚫</h1>
        <h2 style="margin: 0 0 10px 0;">Content Blocked</h2>
        <p style="margin: 0; opacity: 0.9;">This site matches blocked keywords in your NSFW AI Blocker settings.</p>
      </div>
    </div>
  `;
  document.body.style.margin = '0';
  document.body.style.padding = '0';
}

/**
 * Process all existing content
 */
function processAllContent() {
  const images = Array.from(document.querySelectorAll('img'));
  const videos = Array.from(document.querySelectorAll('video'));

  images.forEach(img => processImage(img));
  videos.forEach(video => processVideo(video));

  // Also check background images and picture elements
  document.querySelectorAll('[style*="background-image"]').forEach(el => {
    processBackgroundImage(el);
  });

  document.querySelectorAll('picture').forEach(picture => {
    const img = picture.querySelector('img');
    if (img) processImage(img);
  });

  // Check iframes
  document.querySelectorAll('iframe').forEach(iframe => {
    processIframe(iframe);
  });
}

/**
 * Process individual image
 */
async function processImage(img) {
  if (img.dataset.nsfwProcessed) return;
  img.dataset.nsfwProcessed = 'true';

  // Check if image is already loaded
  if (!img.src) return;

  try {
    // Skip data URLs for now (too heavy for on-the-fly processing)
    if (img.src.startsWith('data:')) return;

    const result = await classifier.classifyImage(img);
    
    if (result.isNSFW) {
      applyBlockAction(img, result.confidence);
    }
  } catch (error) {
    console.debug('[NSFW Blocker] Error processing image:', error);
  }
}

/**
 * Process individual video
 */
async function processVideo(video) {
  if (video.dataset.nsfwProcessed) return;
  video.dataset.nsfwProcessed = 'true';

  try {
    // Extract first frame from video
    const frame = await extractVideoFrame(video);
    if (frame) {
      const result = await classifier.classifyImage(frame);
      
      if (result.isNSFW) {
        applyBlockActionToVideo(video, result.confidence);
      }
    }
  } catch (error) {
    console.debug('[NSFW Blocker] Error processing video:', error);
  }
}

/**
 * Process background images
 */
async function processBackgroundImage(element) {
  if (element.dataset.nsfwProcessed) return;
  element.dataset.nsfwProcessed = 'true';

  const style = window.getComputedStyle(element);
  const bgImage = style.backgroundImage;

  if (bgImage && bgImage !== 'none') {
    const url = bgImage.match(/url\(['"]?([^'")]+)['"]?\)/);
    if (url && url[1]) {
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = url[1];
        img.onload = async () => {
          const result = await classifier.classifyImage(img);
          if (result.isNSFW) {
            element.style.backgroundImage = 'none';
            element.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
            addBlurOverlay(element);
          }
        };
      } catch (error) {
        console.debug('[NSFW Blocker] Error processing background image:', error);
      }
    }
  }
}

/**
 * Process iframes (YouTube, Vimeo, etc.)
 */
function processIframe(iframe) {
  // For now, we'll just monitor embedded videos
  // Deep iframe content requires additional permissions
}

/**
 * Extract first frame from video
 */
function extractVideoFrame(video) {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 320;
    canvas.height = video.videoHeight || 240;
    const ctx = canvas.getContext('2d');

    const drawFrame = () => {
      try {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        resolve(canvas);
      } catch {
        resolve(null);
      }
    };

    if (video.readyState >= 2) {
      drawFrame();
    } else {
      video.addEventListener('canplay', drawFrame, { once: true });
      setTimeout(() => resolve(null), 5000); // Timeout after 5s
    }
  });
}

/**
 * Apply block action to image
 */
function applyBlockAction(img, confidence) {
  if (settings.blockAction === 'remove') {
    img.style.display = 'none';
  } else {
    // Blur
    img.style.filter = 'blur(20px)';
    img.style.opacity = '0.5';
    addBlurOverlay(img);
  }
}

/**
 * Apply block action to video
 */
function applyBlockActionToVideo(video, confidence) {
  if (settings.blockAction === 'remove') {
    video.style.display = 'none';
  } else {
    // Blur
    video.style.filter = 'blur(20px)';
    video.style.opacity = '0.5';
    addBlurOverlay(video);
  }
}

/**
 * Add visual overlay to blocked content
 */
function addBlurOverlay(element) {
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.7);
    font-weight: bold;
    pointer-events: none;
    z-index: 999999;
  `;
  overlay.textContent = '🚫 NSFW';

  const parent = element.parentElement;
  if (parent && parent.style.position !== 'absolute' && parent.style.position !== 'fixed' && parent.style.position !== 'relative') {
    parent.style.position = 'relative';
  }

  if (parent) {
    parent.appendChild(overlay);
  }
}

/**
 * Observe DOM for new content
 */
function observeNewContent() {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) { // Element node
          if (node.tagName === 'IMG') processImage(node);
          if (node.tagName === 'VIDEO') processVideo(node);
          if (node.tagName === 'PICTURE') {
            const img = node.querySelector('img');
            if (img) processImage(img);
          }
          
          // Recursively process newly added subtrees
          const images = node.querySelectorAll('img');
          const videos = node.querySelectorAll('video');
          images.forEach(img => processImage(img));
          videos.forEach(video => processVideo(video));
        }
      });
    });
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
}

/**
 * ML Classifier Class
 */
class MLClassifier {
  constructor() {
    this.model = null;
    this.useWebGPU = true;
  }

  async init() {
    try {
      // Try to use WebGPU if available
      if (navigator.gpu && await this.isWebGPUSupported()) {
        this.useWebGPU = true;
        console.log('[NSFW Blocker] Using WebGPU acceleration');
      } else {
        this.useWebGPU = false;
        console.log('[NSFW Blocker] Using standard acceleration');
      }

      // Load nsfwjs model
      const script = document.createElement('script');
      script.src = chrome.runtime.getURL('src/ml/nsfwjs.min.js');
      script.onload = async () => {
        this.model = await nsfwjs.load();
      };
      document.head.appendChild(script);
    } catch (error) {
      console.error('[NSFW Blocker] Error initializing ML model:', error);
    }
  }

  async isWebGPUSupported() {
    try {
      const adapter = await navigator.gpu.requestAdapter();
      return adapter !== null;
    } catch {
      return false;
    }
  }

  async classifyImage(imageElement) {
    if (!this.model) {
      return { isNSFW: false, confidence: 0 };
    }

    try {
      const predictions = await this.model.classify(imageElement);
      
      // Look for NSFW predictions
      const nsfwPrediction = predictions.find(p => p.className === 'Hentai' || p.className === 'Porn' || p.className === 'Sexy');
      
      if (nsfwPrediction && nsfwPrediction.probability > (settings.sensitivity || 0.6)) {
        return {
          isNSFW: true,
          confidence: nsfwPrediction.probability,
          className: nsfwPrediction.className
        };
      }

      return { isNSFW: false, confidence: 0 };
    } catch (error) {
      console.debug('[NSFW Blocker] Classification error:', error);
      return { isNSFW: false, confidence: 0 };
    }
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
