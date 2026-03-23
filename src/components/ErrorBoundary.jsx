import { Component } from 'react';

/**
 * Catches any unhandled render errors in the React tree and shows a
 * user-friendly fallback instead of a white blank screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Replace with your error reporting service (Sentry, LogRocket, etc.)
    console.error('Uncaught error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#071527',
        color: '#f0ece2',
        fontFamily: 'Arial, sans-serif',
        padding: '2rem',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#f5a100' }}>
          <i className="fas fa-exclamation-triangle" />
        </div>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '.5rem' }}>
          Something went wrong
        </h1>
        <p style={{ fontSize: '.95rem', color: 'rgba(240,236,226,.55)', maxWidth: '420px', lineHeight: 1.6, marginBottom: '1.5rem' }}>
          We&apos;re sorry — an unexpected error occurred. Please refresh the page or contact us at{' '}
          <a href="mailto:info@pixelceylontours.com" style={{ color: '#0fb3aa' }}>
            info@pixelceylontours.com
          </a>
        </p>
        <button
          onClick={() => window.location.reload()}
          style={{
            background: '#f5a100', color: '#071527', border: 'none',
            padding: '10px 28px', borderRadius: '6px', cursor: 'pointer',
            fontSize: '.9rem', fontWeight: 700,
          }}
        >
          Reload Page
        </button>
      </div>
    );
  }
}
