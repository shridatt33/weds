import React from 'react';

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends React.Component<
  { fallback?: React.ReactNode; children: React.ReactNode },
  State
> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully degrade 3D canvas without breaking the invitation experience
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
