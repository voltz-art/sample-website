import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Locate the mount node defined in index.html and guard against missing DOM root
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to locate #root element in index.html.');
}

// Mount the single-file PulseForge Digital application in React StrictMode
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
