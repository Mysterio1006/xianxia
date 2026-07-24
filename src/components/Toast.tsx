// src/components/Toast.tsx
// 提示消息组件

import { useEffect, useState } from 'preact/hooks';

interface ToastProps {
  message: string;
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, onClose, duration = 2500 }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 200);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={`toast ${visible ? 'toast-visible' : 'toast-hidden'}`} onClick={() => onClose()}>
      <div className="toast-content">{message}</div>
    </div>
  );
}
