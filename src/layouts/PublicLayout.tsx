import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { AuthModal } from '../components/auth/AuthModal';
import { ChatWidget } from '../features/assistant/ChatWidget';
import { useScrollOnNavigate } from '../hooks/useScrollOnNavigate';

/** Shell for every public page: landing, docs, legal pages. */
export function PublicLayout() {
  useScrollOnNavigate();

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col selection:bg-accent selection:text-black">
      <Navbar />

      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      <Footer />
      <AuthModal />
      <ChatWidget />
    </div>
  );
}
