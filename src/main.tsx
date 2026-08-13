import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'kalki-ui/styles.css';
import App from './App.tsx';
import './index.css';
import 'react-creative-text/dist/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
