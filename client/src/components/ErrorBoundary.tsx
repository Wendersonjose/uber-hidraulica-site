import { cn } from "@/lib/utils";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log erro para serviço de monitoramento (ex: Sentry)
    console.error("ErrorBoundary capturou erro:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen p-8 bg-gray-50">
          <div className="flex flex-col items-center w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg">
            <AlertTriangle
              size={48}
              className="text-red-600 mb-6 flex-shrink-0"
            />

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Ocorreu um erro inesperado
            </h2>

            <p className="text-gray-600 mb-6 text-center">
              Pedimos desculpas pelo inconveniente. Por favor, tente recarregar a página.
            </p>

            <div className="p-4 w-full rounded bg-gray-100 overflow-auto mb-6 max-h-60">
              <pre className="text-sm text-gray-700 whitespace-break-spaces">
                {this.state.error?.stack}
              </pre>
            </div>

            <button
              onClick={() => window.location.reload()}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-lg font-medium",
                "bg-blue-600 text-white",
                "hover:bg-blue-700 transition-colors cursor-pointer"
              )}
            >
              <RotateCcw size={16} />
              Recarregar Página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
