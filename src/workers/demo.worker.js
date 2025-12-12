self.onmessage = function (e) {
  console.log('Worker received:', e.data);

  // 模拟耗时操作
  const start = performance.now();
  let result = 0;
  for (let i = 0; i < e.data.iterations; i++) {
    result += Math.sqrt(i);
  }
  const duration = performance.now() - start;

  self.postMessage({
    result: result.toFixed(2),
    duration: duration.toFixed(2),
    input: e.data
  });
};
