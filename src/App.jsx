import { useEffect, useRef } from 'react';
import Page from './Page.jsx';
import { initDapur21 } from './legacy/init.js';

export default function App() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    initDapur21();
  }, []);

  return <Page />;
}
