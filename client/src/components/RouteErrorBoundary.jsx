import React from 'react';
import { isChunkFailure } from '../app/chunkRecovery.mjs';

export default class RouteErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    this.props.onError?.(error);
    console.error(`[${this.props.name || 'Route'}] crashed:`, error, info);
  }
  render() {
    if (this.state.hasError) {
      if (this.props.optional) return null;
      const missingModule = isChunkFailure(this.state.error);
      return (
        <div style={{
          minHeight: '60vh', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '16px',
          padding: '40px', textAlign: 'center', fontFamily: 'Cinzel, serif'
        }}>
          <h2 style={{ color: 'rgba(220,190,80,0.9)', margin: 0 }}>{missingModule ? 'Page files unavailable' : 'Something went wrong'}</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: 0 }}>
            {missingModule ? 'Check your connection and reload to get the latest version.' : 'This page hit an error. Your account and progress are safe.'}
          </p>
          {!missingModule && <pre style={{ color: 'rgba(220,100,100,0.7)', fontSize: '11px', maxWidth: '600px', whiteSpace: 'pre-wrap' }}>
            {this.state.error?.toString()}
          </pre>}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => missingModule ? window.location.reload() : this.setState({ hasError: false, error: null })}
              style={{ padding: '10px 24px', background: 'rgba(40,50,20,0.8)', border: '1px solid rgba(180,140,40,0.5)', borderRadius: '8px', color: 'rgba(220,190,80,0.9)', cursor: 'pointer', fontFamily: 'Cinzel, serif' }}
            >{missingModule ? 'Reload page' : 'Try Again'}</button>
            <button
              onClick={() => { window.location.href = '/'; }}
              style={{ padding: '10px 24px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontFamily: 'Cinzel, serif' }}
            >Go Home</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
