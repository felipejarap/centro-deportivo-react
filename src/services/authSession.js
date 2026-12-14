const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const USER_ID_KEY = 'kronofit_user_id';

function readExpiration(token) {
  // Lee la fecha de vencimiento incluida en el token para calcular cuándo renovarlo.
  // Esta lectura solo sirve como aviso para el navegador: no comprueba que el token sea auténtico.
  if (!token) return null;
  try {
    const encodedPayload = token.split('.')[1];
    if (!encodedPayload) return null;
    const payload = JSON.parse(atob(encodedPayload.replace(/-/g, '+').replace(/_/g, '/')));
    return Number.isFinite(payload.exp) ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

// Recupera la credencial breve que acompaña las solicitudes protegidas.
export function getSessionToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

// Recupera la credencial de mayor duración, reservada para renovar la sesión.
export function getSessionRefreshToken() {
  return sessionStorage.getItem(REFRESH_TOKEN_KEY);
}

// Calcula el vencimiento de la credencial breve en milisegundos desde el 1 de enero de 1970,
// que es la fecha de referencia usada por JavaScript.
export function getSessionTokenExpiry() {
  return readExpiration(getSessionToken());
}

// Calcula el vencimiento de la credencial de renovación en milisegundos.
export function getSessionRefreshTokenExpiry() {
  return readExpiration(getSessionRefreshToken());
}

// Conserva las credenciales y el identificador de usuario en el almacenamiento temporal de esta
// pestaña, para reutilizarlos mientras dure la sesión.
export function saveSession(token, userId, refreshToken) {
  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(USER_ID_KEY, String(userId));
  if (refreshToken) {
    sessionStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  } else {
    sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  }
}

// Recupera el identificador que permite mantener asociado el perfil a la sesión actual.
export function getSessionUserId() {
  return sessionStorage.getItem(USER_ID_KEY);
}

// Borra las credenciales y el identificador al cerrar sesión o cuando el servidor ya no los acepta.
export function clearSession() {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  sessionStorage.removeItem(USER_ID_KEY);
}
