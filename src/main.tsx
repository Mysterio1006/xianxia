// src/main.tsx
// 应用入口

import { render, h, Fragment } from 'preact';
import { App } from './components/App';
import { ErrorBoundary } from './components/ErrorBoundary';

// 【核心防御】全局注入 JSX Pragma
// 解决底层 Rust SWC 引擎采用 Classic 模式编译时，各文件缺少 import { h } 导致的 "h is not defined" 致命错误
// 此方案可免去在全部几十个 TSX 文件中手动引入 h 的痛苦
;(window as any).h = h;
;(window as any).Fragment = Fragment;

function main() {
  const root = document.getElementById('app');
  if (!root) {
    console.error('找不到 #app 根节点');
    return;
  }
  
  render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>,
    root
  );
}

main();