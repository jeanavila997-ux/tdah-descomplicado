import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import AppAlternative from './AppAlternative.tsx';
import PromoPopup from './components/PromoPopup.tsx';
import './index.css';

const query = new URLSearchParams(window.location.search);
const showLight = query.get('v') === '1';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {showLight ? <App /> : <AppAlternative />}
    <PromoPopup />
  </StrictMode>,
);
