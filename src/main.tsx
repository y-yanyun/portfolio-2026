import React from 'react';
import ReactDOM from 'react-dom/client';
import { Router } from './app/router';
import '@styles/global.css';
import '@styles/animations.css';

/** GitHub Pages 404.html 回退：恢复用户最初请求的子路由 */
try {
  const spaPath = sessionStorage.getItem('gp_spa_path');
  if (spaPath && spaPath.startsWith('/portfolio-2026/')) {
    sessionStorage.removeItem('gp_spa_path');
    window.history.replaceState(null, '', spaPath);
  }
} catch {
  // sessionStorage 不可用时忽略，直接回落首页
}

/**
 * 应用入口文件
 * 挂载 React 应用并注入全局样式
 */
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
);
