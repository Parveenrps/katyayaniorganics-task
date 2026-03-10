import { useState } from "react";

export default function AuthPage({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (isLogin) await onAuth.login(email, password);
      else await onAuth.register(name, email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function switchMode() {
    setError(""); setName(""); setEmail(""); setPassword("");
    setIsLogin((v) => !v);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-icon">✦</div>
          <h1>TaskPortal</h1>
          <p>{isLogin ? "Welcome back" : "Create your account"}</p>
        </div>

        <div className="auth-tabs">
          <button className={isLogin ? "tab active" : "tab"} onClick={() => isLogin || switchMode()}>Sign In</button>
          <button className={!isLogin ? "tab active" : "tab"} onClick={() => !isLogin || switchMode()}>Register</button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="field">
              <label>Full Name</label>
              <input type="text" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          </div>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Please wait…" : isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button className="link-btn" onClick={switchMode}>{isLogin ? "Register" : "Sign In"}</button>
        </p>
      </div>
    </div>
  );
}