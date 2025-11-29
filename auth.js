/* auth.js - frontend-only demo auth utilities
   - Demo users only. Replace with server auth for production.
*/
const DEMO_USERS = [
  { username: "admin", password: "admin123", role: "Admin", page: "index.html" },
  { username: "donor", password: "donor123", role: "Donor", page: "index.html" },
  { username: "recipient", password: "rec123", role: "Recipient", page: "index.html" },
  { username: "logistics", password: "log123", role: "Logistics", page: "index.html" }
];

const AUTH_KEY = 'hh_auth_token';

function findDemoUser(username, password) {
  return DEMO_USERS.find(u => u.username === username && u.password === password) || null;
}
function setAuthToken(obj) { localStorage.setItem(AUTH_KEY, JSON.stringify(obj)); }
function getAuthToken() { try { return JSON.parse(localStorage.getItem(AUTH_KEY)); } catch(e){ return null; } }
function clearAuthToken() { localStorage.removeItem(AUTH_KEY); }

// call on pages that require login; if not logged in -> redirect to login.html
// if allowRoles is provided (array of role names), will redirect if role not allowed
function requireAuth(allowRoles = null) {
  const auth = getAuthToken();
  if (!auth) {
    window.location.href = "login.html";
    return null;
  }
  if (Array.isArray(allowRoles) && !allowRoles.includes(auth.role)) {
    // unauthorized for this page
    alert('You are not authorized to view this page.');
    window.location.href = "login.html";
    return null;
  }
  return auth;
}

// helper to inject username on pages
function renderUserWidget(userElId) {
  const auth = getAuthToken();
  const el = document.getElementById(userElId);
  if (!el) return;
  if (auth) el.textContent = `${auth.username} (${auth.role})`;
  else el.textContent = '';
}
