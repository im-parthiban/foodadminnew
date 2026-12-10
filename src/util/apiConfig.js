// The backend address comes from the environment, so the same code
// works on your PC and when deployed.
const BASE = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");

export const API_URL = `${BASE}/api`;