const configuredUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

export const API_BASE_URL = configuredUrl ? configuredUrl.replace(/\/$/, '') : '';

export function requireApiUrl() {
  if (!API_BASE_URL) {
    throw new Error('Set EXPO_PUBLIC_API_BASE_URL to your backend LAN URL, for example http://192.168.1.20:8080.');
  }
  return API_BASE_URL;
}
