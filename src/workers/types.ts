// src/workers/types.ts
export interface WorkerMessage {
  type: string;
  data?: any;
  id?: string;
}

export interface WorkerResult {
  id?: string;
  type: string;
  result?: any;
  error?: string;
  success: boolean;
}

// src/workers/typed.worker.ts
import type { WorkerMessage, WorkerResult } from './types';

const ctx: Worker = self as any;

ctx.onmessage = function (e: MessageEvent<WorkerMessage>) {
  // TypeScript 类型安全
  const result: WorkerResult = {
    id: e.data.id,
    type: e.data.type,
    result: 'processed',
    success: true
  };
  ctx.postMessage(result);
};
