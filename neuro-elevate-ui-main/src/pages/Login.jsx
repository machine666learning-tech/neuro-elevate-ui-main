import React, { useState } from 'react';

export default function Login({ go }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }

    // Simulate login (no real backend)
    const savedEmail = localStorage.getItem('userEmail');
    const savedPassword = localStorage.getItem('userPassword');

    if (savedEmail === email && savedPassword === password) {
      localStorage.setItem('isLoggedIn', 'true');
      alert('Login successful!');
      go('/personal'); // next page after login
    } else {
      alert('Invalid credentials or user does not exist. Please sign up first.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] p-4">
      <div className="w-2/4 max-w-5xl bg-card rounded-xl p-6 mx-auto">
        <h1 className="text-2xl font-bold mb-4">WELCOME</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded border border-[var(--accent)] bg-transparent"
          />
          <input
            required
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded border border-[var(--accent)] bg-transparent"
          />
          <button
            type="submit"
            className="w-full py-3 rounded bg-[var(--accent)] text-black font-semibold"
          >
            LOGIN
          </button>
        </form>
        <div className="mt-4 text-sm">
          <a
            className="text-[var(--link)] cursor-pointer"
            onClick={() => go('/signup')}
          >
            signup
          </a>
        </div>
      </div>
    </div>
  );
}
