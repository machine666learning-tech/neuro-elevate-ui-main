// src/utils/authStorage.js

// Load all users (simulate a local JSON database)
export const loadUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

// Save all users back to localStorage
export const saveUsers = (users) => {
  localStorage.setItem('users', JSON.stringify(users));
};

// Add a new user
export const addUser = (email, password) => {
  const users = loadUsers();
  const exists = users.find(u => u.email === email);
  if (exists) return false; // already exists
  users.push({ email, password });
  saveUsers(users);
  return true;
};

// Validate login
export const validateLogin = (email, password) => {
  const users = loadUsers();
  return users.find(u => u.email === email && u.password === password);
};

// Clear all (for logout)
export const clearSession = () => {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userEmail');
};

