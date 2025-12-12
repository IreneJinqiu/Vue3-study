<template>
  <div class="demo">
    <h2>WorkerDemo</h2>
    <br />
    <div class="button">
      <button @click="runWorker">Run in Worker</button>
      <button @click="runMain">Run in Main Thread</button>
    </div>
    <div v-if="result">
      <h3>Result: {{ result.result }}</h3>
      <p>Duration: {{ result.duration }}ms</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const result = ref(null);

const runWorker = () => {
  const worker = new Worker(new URL('../workers/demo.worker.js', import.meta.url));

  worker.onmessage = (e) => {
    result.value = e.data;
    worker.terminate();
  };

  worker.postMessage({ iterations: 1000000 });
};

const runMain = () => {
  const start = performance.now();
  let res = 0;
  for (let i = 0; i < 1000000; i++) {
    res += Math.sqrt(i);
  }
  const duration = performance.now() - start;

  result.value = {
    result: res.toFixed(2),
    duration: duration.toFixed(2),
    input: { iterations: 1000000 }
  };
};
</script>
<style scoped>
.demo {
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;

  div.button {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
  }

  button {
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    max-width: 180px;
  }
}
</style>
