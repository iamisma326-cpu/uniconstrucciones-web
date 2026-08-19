import { Component, ReactNode, ErrorInfo } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  className?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  declare state: ErrorBoundaryState;
  declare props: ErrorBoundaryProps;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[ErrorBoundary]', error.message, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          className={this.props.className}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '200px',
            padding: '24px',
            background: 'rgba(128, 0, 32, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(128, 0, 32, 0.1)',
            color: 'var(--color-text-muted)',
            fontSize: '0.9rem',
            textAlign: 'center',
          }}
        >
          <div>
            <p style={{ fontWeight: 600, marginBottom: '4px', color: 'var(--color-primary)' }}>
              Componente no disponible temporalmente
            </p>
            <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>
              Por favor, recargue la página para continuar.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
