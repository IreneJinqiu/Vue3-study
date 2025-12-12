// Web Worker - 执行耗时计算

self.onmessage = function (event) {
  const { type, iterations, timestamp } = event.data;

  if (type === 'calculate') {
    const startTime = performance.now();

    try {
      // 模拟复杂计算
      let result = heavyCalculation(iterations);

      const duration = performance.now() - startTime;

      // 发送结果回主线程
      self.postMessage({
        type: 'result',
        iterations,
        result,
        duration,
        timestamp,
        workerId: self.name || 'calculator'
      });
    } catch (error) {
      self.postMessage({
        type: 'error',
        error: error.message,
        timestamp
      });
    }
  }
};

// 耗时计算函数
function heavyCalculation(iterations) {
  let sum = 0;
  for (let i = 0; i < iterations; i++) {
    sum += Math.sqrt(i) * Math.sin(i) * Math.cos(i);
  }
  return sum;
}

// 支持多种计算类型
// 其它计算函数如 fibonacci/primality 检测在需要时可添加并导出

// 错误处理
self.onerror = function (error) {
  console.error('Worker error:', error);
};
