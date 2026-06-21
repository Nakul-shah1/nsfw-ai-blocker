# Machine Learning & GPU Acceleration Guide

## Table of Contents
1. [nsfwjs Overview](#nsfwjs-overview)
2. [Model Architecture](#model-architecture)
3. [WebGPU Acceleration](#webgpu-acceleration)
4. [Performance Optimization](#performance-optimization)
5. [Custom Model Integration](#custom-model-integration)
6. [Troubleshooting](#troubleshooting)

## nsfwjs Overview

### What is nsfwjs?

[nsfwjs](https://github.com/infinitered/nsfwjs) is a JavaScript library that uses a pre-trained deep learning model to classify images as:

- **Neutral**: Safe, non-sexual content
- **Drawing**: Artistic drawings/illustrations
- **Hentai**: Cartoon/anime sexual content
- **Porn**: Explicit sexual content
- **Sexy**: Suggestive but not explicit content

### Why nsfwjs?

✅ **Advantages:**
- Works entirely in-browser (no server calls)
- Fast inference (~200ms on CPU, ~40ms on GPU)
- Good accuracy for most use cases
- Pre-trained weights included
- Free and open-source
- Mobile-friendly

❌ **Limitations:**
- May not catch all NSFW variations
- Requires JavaScript runtime
- Large model size (~50MB)
- Different cultural standards for "NSFW"

### Model Details

```
Architecture: MobileNetV2 + Custom Head
Input Size: 224x224 RGB image
Output: 5 classification probabilities
Model Size: ~50MB
Quantization: Float32 (can be reduced to Float16 with WebGPU)
```

## Model Architecture

### Classification Pipeline

```
Input Image (any size)
    ↓
Resize to 224x224
    ↓
Normalize pixels (0-1 range)
    ↓
MobileNetV2 Feature Extraction
    ↓
Global Average Pooling
    ↓
Dense Layers (512 → 256 → 5)
    ↓
Softmax Activation
    ↓
5 Class Probabilities
    ↓
Select Highest Probability
```

### Decision Logic

```javascript
// Determine if image is NSFW
const nsfwClasses = ['Hentai', 'Porn', 'Sexy'];
const predictions = model.classify(image);

const nsfwPrediction = predictions.find(p => 
  nsfwClasses.includes(p.className)
);

const isNSFW = nsfwPrediction && 
               nsfwPrediction.probability > sensitivityThreshold;
```

### Sensitivity Calibration

| Threshold | Behavior | Use Case |
|-----------|----------|----------|
| 0.1 - 0.3 | Very Strict | Conservative (may block safe content) |
| 0.4 - 0.6 | Balanced | Recommended default |
| 0.7 - 0.9 | Lenient | Only obvious content |

## WebGPU Acceleration

### What is WebGPU?

WebGPU is a modern GPU API that allows JavaScript to directly interface with device GPUs for parallel computation.

### Performance Comparison

```
                CPU Only    WebGPU      Improvement
Image:          ~200ms      ~40ms       5x faster
Video Frame:    ~100ms      ~30ms       3x faster
Memory:         ~80MB       ~120MB      +50% (cached)
Battery:        High        Low         Significant
```

### WebGPU Architecture

```javascript
// 1. Request GPU Adapter
const adapter = await navigator.gpu?.requestAdapter();

// 2. Create Device
const device = await adapter?.requestDevice();

// 3. Create Texture from Image
const texture = device.createTexture({
  size: [224, 224],
  format: 'rgba8unorm',
  usage: GPUTextureUsage.TEXTURE_BINDING | ...
});

// 4. Write Image Data
device.queue.writeTexture(
  { texture },
  imageData,
  { bytesPerRow: 224 * 4 },
  { width: 224, height: 224 }
);

// 5. Run Compute Shader
// Model inference happens here

// 6. Read Results
const result = await readBuffer(outputBuffer);
```

### Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 113+ | ✅ Stable |
| Edge | 113+ | ✅ Stable |
| Safari | 18+ | ✅ Coming Soon |
| Firefox | - | ⏳ In Development |

### Enabling WebGPU

**Chrome/Edge**: Enable automatically in v113+
**Older versions**: `chrome://flags/` → Search "WebGPU" → Enable

## Performance Optimization

### Memory Optimization

```javascript
// Lazy load model only when needed
if (shouldProcessImage(element)) {
  model = await nsfwjs.load(); // Load once
}

// Clean up after processing
model.dispose(); // Free GPU memory
```

### Batch Processing

```javascript
// Process multiple images efficiently
const images = document.querySelectorAll('img');
const batch = [];

for (const img of images) {
  batch.push(img);
  
  if (batch.length === 10) {
    // Process batch together
    await processBatch(batch);
    batch = [];
  }
}
```

### Caching Predictions

```javascript
// Cache predictions for same image
const predictionCache = new Map();

function classifyImage(imageUrl) {
  if (predictionCache.has(imageUrl)) {
    return predictionCache.get(imageUrl);
  }
  
  const prediction = model.classify(image);
  predictionCache.set(imageUrl, prediction);
  return prediction;
}
```

### Throttling Classification

```javascript
// Throttle rapid mutations
let lastProcessTime = 0;
const throttleMs = 1000;

if (Date.now() - lastProcessTime > throttleMs) {
  processImage(image);
  lastProcessTime = Date.now();
}
```

## Custom Model Integration

### Using TensorFlow.js Models

```javascript
// Alternative: Use TensorFlow.js
import * as tf from '@tensorflow/tfjs';
import * as nsfwjs from 'nsfwjs';

async function loadCustomModel() {
  const model = await tf.loadLayersModel('path/to/model.json');
  return model;
}
```

### Fine-Tuning the Model

For better accuracy on specific content:

```python
# Python (for offline fine-tuning)
import tensorflow as tf
from nsfwjs import load_model

# Load base model
base_model = load_model()

# Add custom layers
x = base_model.output
predictions = tf.keras.layers.Dense(
  5, 
  activation='softmax'
)(x)

model = tf.keras.Model(
  inputs=base_model.input,
  outputs=predictions
)

# Fine-tune on your data
model.fit(training_data, epochs=10)

# Export for JS
model.save('path/to/output')
```

### Using Alternative Models

```javascript
// YOLO (Real-time Object Detection)
import * as yolo from '@onnxruntime/web';

// Instead of classification, use detection
// This can identify body parts and objects

// OpenCV.js
// More flexible but heavier library
```

## Troubleshooting

### Model Not Loading

**Problem**: "Failed to load model"

**Solutions**:
1. Check internet connection
2. Verify CORS headers on CDN
3. Try offline version: Pack model with extension

```javascript
// Use offline model
const modelPath = chrome.runtime.getURL('assets/model.json');
const model = await nsfwjs.load(modelPath);
```

### Poor Classification Accuracy

**Problem**: Blocking wrong content or missing NSFW

**Causes & Solutions**:
1. **Sensitivity too high/low** → Adjust threshold
2. **Image compression** → Original quality needed
3. **Non-standard formats** → Convert to JPEG/PNG
4. **Unusual angles/context** → Model limitation

**Debug Info**:
```javascript
const predictions = await model.classify(image);
console.table(predictions);

// All probabilities shown
// [
//   {className: 'Neutral', probability: 0.45},
//   {className: 'Porn', probability: 0.30},
//   {className: 'Hentai', probability: 0.20},
//   {className: 'Sexy', probability: 0.05},
//   {className: 'Drawing', probability: 0.00}
// ]
```

### WebGPU Not Activating

**Problem**: GPU acceleration not being used

**Debug**:
```javascript
const supported = await navigator.gpu?.requestAdapter();
console.log('WebGPU Support:', !!supported);

const info = await navigator.gpu?.requestAdapter()
  ?.requestAdapterInfo();
console.log('GPU Info:', info);
```

**Fallback Options**:
- Check CORS: Images need `crossOrigin="anonymous"`
- Clear browser cache
- Update GPU drivers
- Try different browser

### High Memory Usage

**Problem**: Extension uses 100+ MB RAM

**Solutions**:
```javascript
// Dispose of model after use
model.dispose();

// Limit concurrent classifications
const MAX_CONCURRENT = 5;
let activeClassifications = 0;

// Close unused web workers
worker.terminate();

// Reduce cache size
if (predictionCache.size > 1000) {
  predictionCache.clear();
}
```

### Timeout Errors

**Problem**: "Classification timeout"

**Causes**:
- Model loading takes too long
- GPU busy with other operations
- Browser resource constraints

**Solutions**:
```javascript
// Set timeout
const classifyWithTimeout = async (image, timeoutMs = 5000) => {
  return Promise.race([
    model.classify(image),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Timeout')), timeoutMs)
    )
  ]);
};

// Preload model on extension init
chrome.runtime.onInstalled.addListener(async () => {
  const model = await nsfwjs.load();
  // Keep in memory for fast access
});
```

## Performance Benchmarks

### Typical Device Performance

```
Desktop (RTX 3060):
- Image Classification: 10-20ms
- Batch (10 images): 80-120ms
- GPU Memory: 100-150MB

MacBook (M1/M2):
- Image Classification: 30-50ms
- Batch (10 images): 150-250ms
- GPU Memory: 200-300MB

Android Phone (Snapdragon 888):
- Image Classification: 50-100ms
- Batch (10 images): 300-600ms
- GPU Memory: 150-250MB
```

## Advanced Configuration

### Custom Pipeline

```javascript
class CustomNSFWProcessor {
  async process(image) {
    // 1. Preprocess
    const processed = await this.preprocess(image);
    
    // 2. Classify
    const predictions = await model.classify(processed);
    
    // 3. Post-process
    return this.postprocess(predictions);
  }
  
  async preprocess(image) {
    // Enhance contrast, adjust brightness
    // Improve detection accuracy
  }
  
  postprocess(predictions) {
    // Apply custom weighting
    // Factor in image quality
    // Consider context
  }
}
```

### Real-time Video Processing

```javascript
async function processVideoStream() {
  const video = document.querySelector('video');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  async function frame() {
    ctx.drawImage(video, 0, 0);
    const prediction = await model.classify(canvas);
    
    if (isPNSFW(prediction)) {
      video.style.filter = 'blur(20px)';
    }
    
    requestAnimationFrame(frame);
  }
  
  frame();
}
```

---

## References

- [nsfwjs Documentation](https://github.com/infinitered/nsfwjs)
- [WebGPU Spec](https://www.w3.org/TR/webgpu/)
- [TensorFlow.js](https://www.tensorflow.org/js)
- [MobileNet Paper](https://arxiv.org/abs/1704.04861)

## Support

For issues or questions:
- [GitHub Issues](https://github.com/Nakul-shah1/nsfw-ai-blocker/issues)
- [nsfwjs Issues](https://github.com/infinitered/nsfwjs/issues)
- [WebGPU Discussions](https://github.com/gpuweb/gpuweb/discussions)
