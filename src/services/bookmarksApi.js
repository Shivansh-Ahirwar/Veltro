import axios from 'axios';
import { requireApiUrl } from './apiConfig';

// axios.create produces the shared timeout-configured client used by each endpoint.
// eslint-disable-next-line import/no-named-as-default-member
const client = axios.create({ timeout: 10000, headers: { 'Content-Type': 'application/json' } });
const endpoint = (path) => `${requireApiUrl()}/api/${path}`;
const faviconCache = new Map();

export const bookmarksApi = {
  async list(params = {}) { return (await client.get(endpoint('bookmarks'), { params })).data; },
  async get(id) { return (await client.get(endpoint(`bookmarks/${id}`))).data; },
  async create(data) { return (await client.post(endpoint('bookmarks'), data)).data; },
  async update(id, data) { return (await client.put(endpoint(`bookmarks/${id}`), data)).data; },
  async remove(id) { await client.delete(endpoint(`bookmarks/${id}`)); },
  async toggleFavorite(id) { return (await client.patch(endpoint(`bookmarks/${id}/favorite`))).data; },
  async categories() { return (await client.get(endpoint('categories'))).data; },
};

export function getFaviconUrl(url) {
  try {
    const { hostname } = new URL(url.startsWith('http') ? url : `https://${url}`);
    const domain = hostname.toLowerCase();
    if (!faviconCache.has(domain)) faviconCache.set(domain, `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`);
    return faviconCache.get(domain);
  } catch {
    return null;
  }
}

export function getErrorMessage(error) {
  return error?.response?.data?.message || error?.message || 'Something went wrong. Please try again.';
}
