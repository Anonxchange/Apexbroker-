import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { normalizeRoute } from './context/RouterContext';
import { applyRouteStylesheet } from './utils/themeStyles';

applyRouteStylesheet(normalizeRoute(window.location.pathname));

createRoot(document.getElementById('root')!).render(<App />);
