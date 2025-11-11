import React, { useState } from 'react';

export default function Signup({ go }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }

    // Simulate storing in localStorage (not backend)
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userPassword', password);
    alert('Signup successful! Please log in.');
    go('/'); // navigate to login
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] p-4">
      <div className="w-3/4 max-w-5xl bg-card rounded-xl p-6 mx-auto">
        <h1 className="text-2xl font-bold mb-4">Create Account</h1>
        <form onSubmit={handleSignup} className="space-y-4">
          <input
            required
            type="email"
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
            Sign Up
          </button>
        </form>
        <div className="mt-4 text-sm text-center">
          <a
            className="text-[var(--link)] cursor-pointer"
            onClick={() => go('/')}
          >
            Already have an account? Login
          </a>
        </div>
      </div>
    </div>
  );
}
