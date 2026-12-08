import { lazy, Suspense } from 'react';
import ContactPage from '../pages/ContactPage.jsx';

const PortfolioPage = lazy(() => import('../pages/PortfolioPage.jsx'));

export default function App() {
  if (/\/(contact|form)(?:\/index\.html|\/)?$/.test(window.location.pathname)) {
    return <ContactPage />;
  }

  return <Suspense><PortfolioPage /></Suspense>;
}
