import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  hasError: boolean;
}

/** Catches render errors and shows a gentle fallback instead of a white page. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Console only — no analytics, no network reporting.
    console.error('ONEderland error boundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="scene" role="alert" style={{ textAlign: 'center', margin: '24px auto', maxWidth: 560 }}>
          <h2 className="scene-heading">A tiny tumble in the magic…</h2>
          <p>Something did not sparkle right. Please refresh the page to continue the journey.</p>
          <button type="button" className="btn3d btn3d--primary" onClick={() => window.location.reload()}>
            Refresh the page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
