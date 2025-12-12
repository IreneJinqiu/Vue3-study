<!-- 使用组合式函数的组件 -->
<!-- src/components/WorkerWithComposable.vue -->
<template>
  <div class="composable-worker">
    <h2>🎯 使用组合式函数封装的 Worker</h2>

    <div class="controls">
      <button @click="initWorkerHandler" :disabled="isRunning" class="btn-start">
        {{ isRunning ? 'Worker 运行中' : '初始化 Worker' }}
      </button>

      <button @click="calculate" :disabled="!isRunning || isLoading" class="btn-calculate">
        {{ isLoading ? '计算中...' : '开始计算' }}
      </button>

      <button @click="terminate" :disabled="!isRunning" class="btn-stop">停止 Worker</button>

      <div class="input-group">
        <label>计算复杂度：</label>
        <input v-model.number="iterations" type="range" min="1000" max="5000000" step="1000" />
        <span>{{ iterations.toLocaleString() }} 次</span>
      </div>
    </div>

    <div class="results">
      <div v-if="result" class="result-card success">
        <h3>✅ 计算结果</h3>
        <p><strong>数值：</strong>{{ result.result }}</p>
        <p><strong>耗时：</strong>{{ result.duration }} ms</p>
        <p><strong>线程ID：</strong>{{ result.workerId }}</p>
      </div>

      <div v-if="error" class="result-card error">
        <h3>❌ 错误信息</h3>
        <p>{{ error }}</p>
      </div>

      <div v-if="isLoading" class="loading">
        <div class="spinner"></div>
        <p>Worker 正在计算中...</p>
      </div>
    </div>

    <div class="stats">
      <h3>📊 统计信息</h3>
      <div class="stats-grid">
        <div class="stat-item">
          <span class="stat-label">Worker 状态：</span>
          <span class="stat-value" :class="statusClass">{{ workerStatus }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">计算次数：</span>
          <span class="stat-value">{{ calculationCount }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">平均耗时：</span>
          <span class="stat-value">{{ averageDuration }} ms</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue';
import { useWorker } from '../composables/useWorker';

// 使用组合式函数
const { isRunning, result, error, isLoading, initWorker, postMessage, terminate } = useWorker(
  '../workers/calculator.worker.js'
);

// 组件自有状态
const iterations = ref(1000000);
const calculationCount = ref(0);
const totalDuration = ref(0);

// 计算属性
const workerStatus = computed(() => {
  if (!isRunning.value) return '未启动';
  if (isLoading.value) return '计算中';
  if (error.value) return '错误';
  if (result.value) return '空闲';
  return '就绪';
});

const statusClass = computed(() => {
  return {
    'status-ready': workerStatus.value === '就绪',
    'status-busy': workerStatus.value === '计算中',
    'status-error': workerStatus.value === '错误',
    'status-idle': workerStatus.value === '空闲'
  };
});

const averageDuration = computed(() => {
  return calculationCount.value > 0
    ? (totalDuration.value / calculationCount.value).toFixed(2)
    : '0.00';
});

// 初始化 Worker
const initWorkerHandler = () => {
  if (initWorker()) {
    console.log('✅ Worker 初始化成功');
  }
};

// 执行计算
const calculate = () => {
  const task = {
    type: 'calculate',
    iterations: iterations.value,
    timestamp: Date.now()
  };

  postMessage(task);

  // 监听结果更新统计
  // 注意：结果更新由 useWorker 的 onmessage 处理
};

// 监听结果变化
import { watch } from 'vue';
watch(result, (newResult) => {
  if (newResult) {
    calculationCount.value++;
    totalDuration.value += newResult.duration;
  }
});

// 组件卸载时确保清理
onUnmounted(() => {
  terminate();
});
</script>

<style scoped>
.composable-worker {
  padding: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  color: white;
  margin: 20px 0;
}

.controls {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 24px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

button {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 140px;
}

.btn-start {
  background: #4caf50;
  color: white;
}

.btn-start:hover:not(:disabled) {
  background: #45a049;
  transform: translateY(-2px);
}

.btn-calculate {
  background: #2196f3;
  color: white;
}

.btn-calculate:hover:not(:disabled) {
  background: #0b7dda;
  transform: translateY(-2px);
}

.btn-stop {
  background: #f44336;
  color: white;
}

.btn-stop:hover:not(:disabled) {
  background: #da190b;
  transform: translateY(-2px);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.input-group {
  display: flex;
  align-items: center;
  gap: 12px;
  background: white;
  padding: 12px 20px;
  border-radius: 8px;
  color: #333;
}

.input-group label {
  font-weight: bold;
}

.input-group input[type='range'] {
  width: 200px;
}

.results {
  margin-bottom: 24px;
}

.result-card {
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 16px;
  animation: slideIn 0.5s ease;
}

.result-card.success {
  background: rgba(76, 175, 80, 0.2);
  border: 2px solid #4caf50;
}

.result-card.error {
  background: rgba(244, 67, 54, 0.2);
  border: 2px solid #f44336;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stats {
  background: rgba(255, 255, 255, 0.1);
  padding: 20px;
  border-radius: 12px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
}

.stat-label {
  font-weight: bold;
}

.stat-value {
  font-family: 'Courier New', monospace;
}

.status-ready {
  color: #4caf50;
}
.status-busy {
  color: #ffc107;
}
.status-error {
  color: #f44336;
}
.status-idle {
  color: #2196f3;
}
</style>
