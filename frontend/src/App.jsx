import { useAuth } from "./hooks/useAuth";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const auth = useAuth();

  if (auth.loading) {
    return (
      <div className="splash">
        <div className="brand-icon splash-icon">✦</div>
      </div>
    );
  }

  if (!auth.user) return <AuthPage onAuth={auth} />;
  return <Dashboard user={auth.user} onLogout={auth.logout} />;
}