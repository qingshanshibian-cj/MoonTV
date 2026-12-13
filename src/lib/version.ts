'use client';

const CURRENT_VERSION = '20261213';

// 版本检查结果枚举
export enum UpdateStatus {
  HAS_UPDATE = 'has_update',
  NO_UPDATE = 'no_update',
  FETCH_FAILED = 'fetch_failed',
}

/**
 * 跳过已失效的第三方上游 VERSION.txt 轮询，消除控制台 404 报错
 */
export async function checkForUpdates(): Promise<UpdateStatus> {
  return UpdateStatus.NO_UPDATE;
}

export { CURRENT_VERSION };
