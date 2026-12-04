import React, { useState } from 'react';
import { login, register } from './auth.js';

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = e => {
    e.preventDefault();
    setError('');
    try {
      const user = mode === 'login' ? login(email, password) : register(name.trim(), email, password);
      onAuth(user);
    } catch (err) {
      setError(err.message);
    }
  };

  const toggle = () => { setMode(m => m === 'login' ? 'register' : 'login'); setError(''); };

  return (
    <div className="auth-backdrop">
      <div className="auth-card">
        <div className="brand" style={{ justifyContent: 'center', marginBottom: 28 }}>
          <span className="brand-icon">
            <svg width={25} height={25} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3h9l5 5v13H5z M14 3v6h5 M8 14l3 3 5-6"/></svg>
          </span>
          <div>Brief<span>Ready</span><small>REQUIREMENTS STUDIO</small></div>
        </div>
        <h2 style={{ textAlign: 'center', marginBottom: 6 }}>{mode === 'login' ? 'Sign in' : 'Create account'}</h2>
        <p style={{ textAlign: 'center', marginBottom: 24 }}>{mode === 'login' ? 'Welcome back to your workspace.' : 'Start your BriefReady workspace.'}</p>
        <form onSubmit={submit}>
          {mode === 'register' && (
            <label className="field">Name
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required autoFocus />
            </label>
          )}
          <label className="field">Email
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required autoFocus={mode === 'login'} />
          </label>
          <label className="field">Password
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required minLength={6} />
          </label>
          {error && <div className="notice warning" role="alert" style={{ marginTop: 12 }}>{error}</div>}
          <button className="btn primary wide" type="submit" style={{ marginTop: 20 }}>
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13 }}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button className="text-btn" type="button" onClick={toggle}>
            {mode === 'login' ? 'Register' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}
