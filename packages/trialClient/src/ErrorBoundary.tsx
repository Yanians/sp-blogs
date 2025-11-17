
import * as React from 'react';

export interface Props {
    children:React.ReactNode;
}

export interface State {
    hasError: boolean;
    error:Error | null;
}

class ErrorBoundary extends React.Component<Props, State>{
    constructor(props:Props) {
        super(props);
        this.state = { hasError:false, error:null };
    }

    static getDeriveStateFromError(error:Error): State {
     return {hasError:true, error }
    }

     componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
    // You can log this to a reporting service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
          <h2>Something went wrong.</h2>
          <p>{this.state.error?.message}</p>
          { process.env.NODE_ENV !== 'development' && (
              <pre style={{ whiteSpace: 'pre-wrap', color: 'green', border:'1px dashed grey',padding:1,}}>
                {this.state.error?.stack}
              </pre> )
          }
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;