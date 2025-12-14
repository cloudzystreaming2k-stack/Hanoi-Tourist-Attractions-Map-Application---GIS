import React from 'react';
import type { ReactNode, ErrorInfo } from 'react';

interface Props {
   children: ReactNode;
}

interface State {
   hasError: boolean;
   error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
   constructor(props: Props) {
      super(props);
      this.state = { hasError: false, error: null };
   }

   static getDerivedStateFromError(error: Error): State {
      return { hasError: true, error };
   }

   componentDidCatch(error: Error, errorInfo: ErrorInfo) {
      console.error('Error caught by boundary:', error);
      console.error('Error info:', errorInfo);
   }

   render() {
      if (this.state.hasError) {
         return (
            <div style={{ padding: '20px', textAlign: 'center', color: '#d32f2f' }}>
               <h2>Something went wrong!</h2>
               <details style={{ whiteSpace: 'pre-wrap', textAlign: 'left' }}>
                  {this.state.error?.toString()}
               </details>
            </div>
         );
      }

      return this.props.children;
   }
}
