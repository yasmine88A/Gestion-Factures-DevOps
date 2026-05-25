import { useLocation } from 'react-router-dom';
import ErrorBoundary from './ErrorBoundary';

/** Réinitialise l'ErrorBoundary à chaque changement de route (évite l'écran d'erreur bloqué après login). */
export default function ErrorBoundaryRouter({ children }) {
  const location = useLocation();
  return (
    <ErrorBoundary resetKey={location.pathname}>
      {children}
    </ErrorBoundary>
  );
}
