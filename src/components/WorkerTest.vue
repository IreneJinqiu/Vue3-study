<template>
  <!-- 基础测试组件 -->
  <div class="worker-test">
    <h2>直接使用 Worker</h2>
    <br />
    <div class="controls">
      <button @click="startWorker" :disabled="workerRunning">
        {{ workerRunning ? 'Worker运行中' : '启动Worker' }}
      </button>
      <button @click="sendMessage" :disabled="!workerRunning">发送计算任务</button>
      <button @click="stopWorker" :disabled="!workerRunning">停止Worker</button>
      <button @click="runInMainThread">在主线程运行（会阻塞UI）</button>

      <div class="input-group">
        <label>计算次数：</label>
        <input v-model.number="iterations" type="number" min="1000" max="10000000" />
      </div>
    </div>

    <div class="results">
      <div class="result-card">
        <h3>Worker 线程结果</h3>
        <div v-if="workerResult">
          <p>计算结果: {{ workerResult.result }}</p>
          <p>耗时: {{ workerResult.duration }}ms</p>
          <p>状态: {{ workerStatus }}</p>
        </div>
        <div v-else>
          <p>等待 Worker 返回结果...</p>
        </div>
      </div>

      <div class="result-card">
        <h3>主线程结果</h3>
        <div v-if="mainThreadResult">
          <p>计算结果: {{ mainThreadResult.result }}</p>
          <p>耗时: {{ mainThreadResult.duration }}ms</p>
          <p>UI阻塞: {{ mainThreadResult.blocked ? '是' : '否' }}</p>
        </div>
      </div>
    </div>

    <div class="logs">
      <h3>日志</h3>
      <div class="log-list">
        <div v-for="(log, index) in logs" :key="index" class="log-item">
          [{{ log.time }}] {{ log.message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue';

// 响应式数据
const iterations = ref(1000000);
const workerRunning = ref(false);
const workerResult = ref(null);
const mainThreadResult = ref(null);
const logs = ref([]);
const workerStatus = ref('未启动');

// Worker 实例
let worker = null;

// 添加日志
const addLog = (message) => {
  logs.value.unshift({
    time: new Date().toLocaleTimeString(),
    message
  });
  if (logs.value.length > 20) logs.value.pop();
};

// 启动 Worker
const startWorker = () => {
  if (typeof Worker === 'undefined') {
    addLog('❌ 浏览器不支持 Web Workers');
    return;
  }

  try {
    // 使用 Vite 的特殊导入方式
    worker = new Worker(new URL('../workers/calculator.worker.js', import.meta.url), {
      type: 'module' // 如果需要 ES 模块
    });

    worker.onmessage = (event) => {
      workerResult.value = event.data;
      workerStatus.value = '空闲';
      addLog(`✅ Worker 返回结果: ${event.data.result}`);
    };

    worker.onerror = (error) => {
      addLog(`❌ Worker 错误: ${error.message}`);
      workerStatus.value = '错误';
    };

    workerRunning.value = true;
    workerStatus.value = '等待中';
    addLog('🚀 Worker 已启动');
  } catch (error) {
    addLog(`❌ 创建 Worker 失败: ${error.message}`);
  }
};

// 发送消息到 Worker
const sendMessage = () => {
  if (worker) {
    const data = {
      type: 'calculate',
      iterations: iterations.value,
      timestamp: Date.now()
    };
    worker.postMessage(data);
    workerResult.value = null;
    workerStatus.value = '计算中';
    addLog(`📤 发送计算任务: ${iterations.value} 次迭代`);
  }
};

// 停止 Worker
const stopWorker = () => {
  if (worker) {
    worker.terminate();
    worker = null;
    workerRunning.value = false;
    workerStatus.value = '已停止';
    addLog('🛑 Worker 已停止');
  }
};

// 在主线程运行计算（会阻塞 UI）
const runInMainThread = () => {
  addLog('⚠️ 在主线程开始计算（UI会卡住）...');
  const startTime = performance.now();

  // 模拟耗时计算
  let result = 0;
  for (let i = 0; i < iterations.value; i++) {
    result += Math.sqrt(i) * Math.sin(i);
    // 每 10000 次检查一次，模拟 UI 卡顿
    if (i % 10000 === 0) {
      // 这会阻塞 UI 更新
      mainThreadResult.value = {
        result: result.toFixed(2),
        duration: (performance.now() - startTime).toFixed(2),
        blocked: true
      };
    }
  }

  const duration = performance.now() - startTime;
  mainThreadResult.value = {
    result: result.toFixed(2),
    duration: duration.toFixed(2),
    blocked: true
  };
  addLog(`⏱️ 主线程计算完成，耗时: ${duration.toFixed(2)}ms`);
};

// 组件卸载时清理
onUnmounted(() => {
  if (worker) {
    worker.terminate();
  }
});
</script>

<style scoped>
.worker-test {
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;
}

.controls {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 30px;
  padding: 20px;
  background: #f5f5f5;
  border-radius: 8px;
}

.controls button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  background: #007bff;
  color: white;
  cursor: pointer;
  transition: background 0.3s;
}

.controls button:hover:not(:disabled) {
  background: #0056b3;
}

.controls button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.input-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.input-group input {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 150px;
}

.results {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
}

.result-card {
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.result-card h3 {
  margin-top: 0;
  color: #333;
}

.logs {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
}

.log-list {
  max-height: 300px;
  overflow-y: auto;
}

.log-item {
  padding: 8px 0;
  border-bottom: 1px solid #eee;
  font-family: 'Courier New', monospace;
  font-size: 14px;
}
</style>
