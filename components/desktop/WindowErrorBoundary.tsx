'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  title: string;
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class WindowErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`Window "${this.props.title}" failed to render`, error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mj-window-error" role="alert">
          <span className="mj-window-error__code">ERR</span>
          <p>
            <strong>{this.props.title}</strong> could not be loaded.
          </p>
          <button type="button" onClick={() => this.setState({ error: null })}>
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
