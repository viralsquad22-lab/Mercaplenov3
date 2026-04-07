import { API_URL } from "../config/env";

function normalizePath(path = "") {
  if (!path) return "";
  return path.startsWith("/") ? path : `/${path}`;
}

function extractErrorMessage(payload, fallback) {
  if (!payload) return fallback;
  if (typeof payload === "string") return payload || fallback;

  return (
    payload.message ||
    payload.error ||
    payload.details ||
    fallback
  );
}

export function buildApiUrl(path = "") {
  return `${API_URL}${normalizePath(path)}`;
}

export async function httpRequest(path, options = {}) {
  const {
    method = "GET",
    data,
    headers = {},
    auth = false,
    token,
    responseType = "json"
  } = options;

  const normalizedMethod = method.toUpperCase();
  const allowBody = normalizedMethod !== "GET" && normalizedMethod !== "HEAD";
  const requestHeaders = { ...headers };
  const isFormData = typeof FormData !== "undefined" && data instanceof FormData;
  const hasPayload = allowBody && data !== undefined && data !== null;

  if (auth) {
    const authToken = token || localStorage.getItem("token");
    if (authToken) {
      requestHeaders.Authorization = `Bearer ${authToken}`;
    }
  }

  if (hasPayload && !isFormData && !requestHeaders["Content-Type"]) {
    requestHeaders["Content-Type"] = "application/json";
  }

  let response;
  try {
    response = await fetch(buildApiUrl(path), {
      method: normalizedMethod,
      headers: requestHeaders,
      body: hasPayload ? (isFormData ? data : JSON.stringify(data)) : undefined
    });
  } catch (fetchError) {
    // Error de red: servidor caido, CORS, URL incorrecta, etc.
    const message =
      fetchError?.message?.toLowerCase().includes("failed to fetch")
        ? "No se pudo conectar con el servidor. Verifica que el backend esté ejecutándose y que la URL de la API sea correcta."
        : fetchError.message || "Error de red desconocido";
    const error = new Error(message);
    error.status = 0;
    throw error;
  }

  if (responseType === "blob") {
    if (!response.ok) {
      const error = new Error(`HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return response.blob();
  }

  const contentType = response.headers.get("content-type") || "";
  const text = response.status === 204 ? "" : await response.text();

  let payload = null;
  if (text) {
    if (contentType.includes("application/json")) {
      try {
        payload = JSON.parse(text);
      } catch {
        payload = null;
      }
    } else {
      payload = text;
    }
  }

  if (!response.ok) {
    const error = new Error(extractErrorMessage(payload, `HTTP ${response.status}`));
    error.status = response.status;
    error.data = payload;
    throw error;
  }

  return payload;
}
