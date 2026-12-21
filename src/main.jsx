import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css';
import { App } from './App.jsx';
import { StyledEngineProvider } from '@mui/material';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StyledEngineProvider enableCssLayer>
      <StrictMode>
        <App />
      </StrictMode>
    </StyledEngineProvider>
  </BrowserRouter>
);
