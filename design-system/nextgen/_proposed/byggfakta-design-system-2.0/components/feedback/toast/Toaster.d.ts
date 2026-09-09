export interface ToasterProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  className?: string;
}

export interface ToastOptions {
  description?: string;
  /** Ms before auto-dismiss. Pass Infinity to require manual dismiss (loading toasts never auto-dismiss). Default 3500. */
  duration?: number;
  id?: string;
}

export interface ToastApi {
  success(message: string, opts?: ToastOptions): string;
  error(message: string, opts?: ToastOptions): string;
  info(message: string, opts?: ToastOptions): string;
  warning(message: string, opts?: ToastOptions): string;
  loading(message: string, opts?: ToastOptions): string;
  message(message: string, opts?: ToastOptions): string;
  dismiss(id?: string): void;
}

/** Mount ONE Toaster near the root of the app. Call Toast.success(...) etc. from anywhere — it's a module-level queue, not a React prop. */
export function Toaster(props: ToasterProps): any;
export const Toast: ToastApi;
