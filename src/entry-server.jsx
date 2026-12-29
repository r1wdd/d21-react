import { renderToString } from 'react-dom/server';
import Page from './Page.jsx';

// Dipakai scripts/prerender.mjs saat build saja, tidak ikut
// bundle browser.
export function render() {
  return renderToString(<Page />);
}
