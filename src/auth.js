const KEY = 'briefready.auth.v1';

export function getUsers() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}

export function getCurrentUser() {
  try { return JSON.parse(sessionStorage.getItem('briefready.session') || 'null'); } catch { return null; }
}

export function register(name, email, password) {
  const users = getUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase()))
    throw new Error('An account with this email already exists.');
  const user = { id: crypto.randomUUID(), name, email, password };
  localStorage.setItem(KEY, JSON.stringify([...users, user]));
  const session = { id: user.id, name: user.name, email: user.email };
  sessionStorage.setItem('briefready.session', JSON.stringify(session));
  return session;
}

export function login(email, password) {
  const user = getUsers().find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) throw new Error('Invalid email or password.');
  const session = { id: user.id, name: user.name, email: user.email };
  sessionStorage.setItem('briefready.session', JSON.stringify(session));
  return session;
}

export function logout() {
  sessionStorage.removeItem('briefready.session');
}
