import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import 'react-creative-text/dist/index.css';
import { ToastProvider, ToastContainer } from 'kalki-ui-toast';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
      <ToastContainer position="top-center" showClose={false} />
    </ToastProvider>
  </StrictMode>
);
