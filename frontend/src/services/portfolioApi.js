const apiUrl = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

async function request(endpoint, options) {
  const response = await fetch(`${apiUrl}/${endpoint}`, options);
  const payload = await response.json().catch(() => null);

  if (!response.ok || payload?.success !== true) {
    const message = response.status >= 400 && response.status < 500 && payload?.success === false
      ? payload.message
      : 'The server is unavailable. Please try again in a moment.';
    throw new Error(message);
  }

  return payload.data;
}

export function getPortfolioResource(endpoint, signal) {
  return request(endpoint, { signal });
}

export function sendContactMessage(message) {
  return request('contact/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  });
}
