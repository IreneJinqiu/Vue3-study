// src/workers/multi-purpose.worker.js
//复杂 Worker - 支持多种操作
self.onmessage = async function (e) {
  const { type, data, id } = e.data;

  try {
    let result;

    switch (type) {
      case 'image-process':
        result = await processImage(data);
        break;

      case 'json-parse':
        result = JSON.parse(data);
        break;

      case 'heavy-compute':
        result = heavyCompute(data);
        break;

      case 'api-fetch':
        result = await fetchData(data);
        break;

      default:
        throw new Error(`未知的操作类型: ${type}`);
    }

    self.postMessage({
      id,
      type,
      result,
      success: true
    });
  } catch (error) {
    self.postMessage({
      id,
      type,
      error: error.message,
      success: false
    });
  }
};

async function processImage(imageData) {
  // 模拟图像处理
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        processed: true,
        size: imageData.length,
        preview: 'data:image/png;base64,...'
      });
    }, 1000);
  });
}

function heavyCompute(params) {
  let result = 0;
  for (let i = 0; i < params.iterations; i++) {
    result += Math.complexOperation(i);
  }
  return result;
}

async function fetchData(url) {
  const response = await fetch(url);
  return response.json();
}
