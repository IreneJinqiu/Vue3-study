// import { ref, onUnmounted } from 'vue'

// export function useWorker(workerPath, options = {}) {
//   const worker = ref(null)
//   const isRunning = ref(false)
//   const result = ref(null)
//   const error = ref(null)
//   const isLoading = ref(false)

//   const initWorker = () => {
//     if (typeof Worker === 'undefined') {
//       throw new Error('浏览器不支持 Web Workers')
//     }

//     try {
//       worker.value = new Worker(new URL(workerPath, import.meta.url), options)
//       isRunning.value = true

//       return true
//     } catch (err) {
//       error.value = err.message
//       return false
//     }
//   }

//   const postMessage = (data) => {
//     if (!worker.value) return

//     return new Promise((resolve, reject) => {
//       isLoading.value = true

//       const messageHandler = (event) => {
//         if (event.data.type === 'error') {
//           error.value = event.data.error
//           reject(event.data)
//         } else {
//           result.value = event.data
//           resolve(event.data)
//         }
//         isLoading.value = false
//         worker.value.removeEventListener('message', messageHandler)
//       }

//       const errorHandler = (err) => {
//         error.value = err.message
//         isLoading.value = false
//         reject(err)
//         worker.value.removeEventListener('error', errorHandler)
//       }

//       worker.value.addEventListener('message', messageHandler)
//       worker.value.addEventListener('error', errorHandler)

//       worker.value.postMessage(data)
//     })
//   }

//   const terminate = () => {
//     if (worker.value) {
//       worker.value.terminate()
//       worker.value = null
//       isRunning.value = false
//     }
//   }

//   // 自动清理
//   onUnmounted(terminate)

//   return {
//     worker,
//     isRunning,
//     result,
//     error,
//     isLoading,
//     initWorker,
//     postMessage,
//     terminate
//   }
// }

//useWorker 组合式函数
// src/composables/useWorker.js
import { ref, onUnmounted } from 'vue';

export function useWorker(workerPath, options = {}) {
  const worker = ref(null);
  const isRunning = ref(false);
  const result = ref(null);
  const error = ref(null);
  const isLoading = ref(false);

  const initWorker = () => {
    if (typeof Worker === 'undefined') {
      throw new Error('浏览器不支持 Web Workers');
    }

    try {
      worker.value = new Worker(new URL(workerPath, import.meta.url), options);
      isRunning.value = true;

      // 设置消息监听
      worker.value.onmessage = (event) => {
        result.value = event.data;
        isLoading.value = false;
      };

      worker.value.onerror = (err) => {
        error.value = err.message;
        isLoading.value = false;
      };

      return true;
    } catch (err) {
      error.value = err.message;
      return false;
    }
  };

  const postMessage = (data) => {
    if (!worker.value || !isRunning.value) {
      throw new Error('Worker 未初始化');
    }

    isLoading.value = true;
    result.value = null;
    worker.value.postMessage(data);
  };

  const terminate = () => {
    if (worker.value) {
      worker.value.terminate();
      worker.value = null;
      isRunning.value = false;
    }
  };

  // 自动清理
  onUnmounted(terminate);

  return {
    // 状态
    worker,
    isRunning,
    result,
    error,
    isLoading,

    // 方法
    initWorker,
    postMessage,
    terminate
  };
}
