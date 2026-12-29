const API = "/api";
export async function request(path, options = {}, userId) {
  const headers = { ...(options.headers || {}) };
  if (userId) headers["x-user-id"] = userId;
  if (options.body && !(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
  const response = await fetch(`${API}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
}