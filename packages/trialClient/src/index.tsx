
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import ErrorBoundary from './ErrorBoundary';
import App from './app';

const root = document.getElementById("root")!;
const  jsx = (
            <React.StrictMode>
                <ErrorBoundary>
                    < App />
                </ErrorBoundary>
            </React.StrictMode>
);
const roots = createRoot(root);
      roots.render(jsx);


