import { handleMockApiRequest } from "./mockBackend";

async function request(endpoint: string, options: RequestInit = {}) {
  // Pure mock-data mode: serve all CRM, Bookings, Operations, Packages & Analytics from localStorage mockBackend
  return handleMockApiRequest(endpoint, options);
}

export const api = {
  get: (endpoint: string, options?: RequestInit) => request(endpoint, { method: "GET", ...options }),
  post: (endpoint: string, body?: unknown, options?: RequestInit) =>
    request(endpoint, { method: "POST", body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined, ...options }),
  put: (endpoint: string, body?: unknown, options?: RequestInit) =>
    request(endpoint, { method: "PUT", body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined, ...options }),
  del: (endpoint: string, options?: RequestInit) => request(endpoint, { method: "DELETE", ...options }),
};
