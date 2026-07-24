// src/components/ErrorBoundary.tsx
// 渲染错误防线，防止组件崩溃导致的白屏死锁

import { Component } from 'preact';
import type { ComponentChildren } from 'preact';

interface Props {
  children: ComponentChildren;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    // 渲染层异常，主动唤起 AppNative 底层交互
    if (window.AppNative && window.AppNative.sys) {
       window.AppNative.sys.showToast('前端阵法核心崩溃', true);
       window.AppNative.sys.copyToClipboard(error.stack || error.message);
    } else {
       console.error('渲染异常:', error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="screen" style={{ justifyContent: 'center', alignItems: 'center', padding: '20px', textAlign: 'center' }}>
          <div style={{ background: 'rgba(217, 80, 78, 0.1)', border: '1px solid #d9504e', padding: '20px', borderRadius: '8px', maxWidth: '500px' }}>
            <h2 style={{ color: '#d9504e', marginBottom: '16px' }}>神识受损</h2>
            <p style={{ color: '#8a7a5a', marginBottom: '20px', fontSize: '14px' }}>
              前端渲染遭遇致命法则冲突，错误日志已通过特权接口自动复制。
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn btn-primary" onClick={this.handleReset}>强行重塑</button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}