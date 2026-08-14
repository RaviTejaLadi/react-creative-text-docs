import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'kalki-ui/styles.css';
import App from './App.tsx';
import './index.css';
// Optional explicit CSS path — styles also load via the package JS entry.
import 'react-creative-text/styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
