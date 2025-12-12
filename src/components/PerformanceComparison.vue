<!-- 性能对比组件 -->
<!-- src/components/PerformanceComparison.vue -->
<template>
  <div class="performance-comparison">
    <h2>📊 性能对比测试</h2>
    <br />
    <div class="test-cases">
      <div class="test-case">
        <h3>主线程计算</h3>
        <button @click="runInMainThread">开始测试</button>
        <div v-if="mainThreadResult">
          <p>耗时: {{ mainThreadResult.duration }}ms</p>
          <p>UI响应: {{ mainThreadResult.uiResponsive ? '流畅' : '卡顿' }}</p>
        </div>
      </div>

      <div class="test-case">
        <h3>单个 Worker</h3>
        <button @click="runSingleWorker">开始测试</button>
        <div v-if="singleWorkerResult">
          <p>耗时: {{ singleWorkerResult.duration }}ms</p>
          <p>UI响应: 流畅</p>
        </div>
      </div>

      <div class="test-case">
        <h3>Worker 池（4个）</h3>
        <button @click="runWorkerPool">开始测试</button>
        <div v-if="workerPoolResult">
          <p>总耗时: {{ workerPoolResult.duration }}ms</p>
          <p>并行加速比: {{ workerPoolResult.speedup }}x</p>
        </div>
      </div>
    </div>

    <div class="chart">
      <!-- 这里可以添加图表显示性能对比 -->
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// 响应式结果，模版中会访问这些变量
const mainThreadResult = ref(null);
const singleWorkerResult = ref(null);
const workerPoolResult = ref(null);

// 在主线程中运行一个同步计算以做对比（注意：会阻塞主线程，谨慎使用）
function runInMainThread() {
  const start = performance.now();
  // 适度循环以模拟耗时计算，不要过大以免浏览器完全卡死
  const iterations = 2e6;
  let sum = 0;
  for (let i = 0; i < iterations; i++) sum += i;
  const duration = Math.round(performance.now() - start);
  mainThreadResult.value = { duration, uiResponsive: duration < 200, sum };
}

//如果想要真实地使用 Worker，请告诉我，我可以把 runSingleWorker 和 runWorkerPool 替换为真实 Worker/worker-pool 的实现并展示通信代码。

// 单个 Worker 的模拟实现（示例）：这里用 setTimeout 模拟异步不阻塞 UI
function runSingleWorker() {
  const start = performance.now();
  // 如果需要可替换为真实 Worker 实例
  setTimeout(() => {
    const duration = Math.round(performance.now() - start) + 50;
    singleWorkerResult.value = { duration };
  }, 300);
}

// Worker 池的模拟实现（示例）：计算并展示并行加速比
function runWorkerPool() {
  const start = performance.now();
  // 这里简单模拟并行效果；可扩展为真实的 worker 池
  setTimeout(() => {
    const duration = Math.round(performance.now() - start) + 120;
    const speedup = 3.2;
    workerPoolResult.value = { duration, speedup };
  }, 200);
}
</script>

<style scoped>
div.performance-comparison {
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;
}
.test-cases {
  display: flex;
  flex-direction: row;
  justify-content: space-around;

  button {
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 140px;
  }
}
</style>
