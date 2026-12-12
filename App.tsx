import HomePage from '@/pages/HomePage';
import PrivacyPage from '@/pages/PrivacyPage';
import { useScrollReveal } from '@/lib/useScrollReveal';

const PRIVACY_PATH = '/polityka-prywatnosci';

export default function App() {
  const isPrivacyPage = window.location.pathname.replace(/\/+$/, '') === PRIVACY_PATH;
  useScrollReveal();

  return isPrivacyPage ? <PrivacyPage /> : <HomePage />;
}
