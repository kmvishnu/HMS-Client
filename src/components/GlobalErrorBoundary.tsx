import { Component, type ErrorInfo, type ReactNode } from 'react';
import EmptyState from './ui/EmptyState';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class GlobalErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="container mx-auto px-6 py-20">
          <EmptyState
            title="Something went wrong"
            description="We encountered an unexpected error. Please try refreshing the page."
            actionLabel="Refresh Page"
            onAction={() => window.location.reload()}
            icon={<AlertTriangle size={48} className="text-amber-500" />}
          />
        </div>
      );
    }

    return this.props.children;
  }
}

export default GlobalErrorBoundary;
