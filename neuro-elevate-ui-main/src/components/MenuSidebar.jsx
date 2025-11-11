import React from 'react';
import { clearSession } from '../utils/authStorage';

export default function MenuSidebar({ open, onClose, go }) {
  const handleLogout = () => {
    clearSession();
    localStorage.clear();
    go('/'); // navigate to login page
    onClose();
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 flex">
          <div className="w-72 bg-card p-4 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-black/30 flex items-center justify-center rounded">NE</div>
              <div className="font-bold">Neuro Elevate</div>
            </div>
            <ul className="space-y-2 flex-grow">
              <li className="cursor-pointer" onClick={() => { go('/personal'); onClose(); }}>Personal details</li>
              <li className="cursor-pointer" onClick={() => { go('/daily'); onClose(); }}>Daily routine</li>
              <li className="cursor-pointer" onClick={() => { go('/screentime'); onClose(); }}>Screen time</li>
              <li className="cursor-pointer" onClick={() => { go('/upload'); onClose(); }}>Upload</li>
            </ul>
            <div className="mt-auto pt-6">
              <button
                className="w-full py-2 rounded bg-[var(--accent)] text-black"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
          <div className="flex-1" onClick={onClose} />
        </div>
      )}
    </>
  );
}
