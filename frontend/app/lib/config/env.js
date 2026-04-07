const DEFAULT_API_URL = ""; // Usamos ruta relativa por defecto (se proxy en Vite o mismo origen)

const rawApiUrl = import.meta.env.VITE_API_URL ?? DEFAULT_API_URL; // Permitimos valor vacío cuando no se define

export const API_URL = rawApiUrl.replace(/\/+$/, "");