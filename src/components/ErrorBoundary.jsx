import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(_error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 text-white p-8">
            <div className="max-w-2xl w-full bg-gray-800 rounded-xl p-8 border border-red-500/30 shadow-2xl">
                <h1 className="text-3xl font-bold text-red-500 mb-4">Something went wrong.</h1>
                <p className="text-gray-300 mb-6">A fatal error stopped the application from rendering.</p>
                
                <div className="bg-black/50 p-4 rounded-lg overflow-auto max-h-64 mb-6 border border-white/10">
                    <code className="text-red-400 block mb-2">{this.state.error && this.state.error.toString()}</code>
                    <pre className="text-xs text-gray-500">{this.state.errorInfo && this.state.errorInfo.componentStack}</pre>
                </div>

                <button 
                    onClick={() => window.location.reload()}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                    Reload Page
                </button>
            </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
