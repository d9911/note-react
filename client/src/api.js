// One place for requests: throws an Error with the message from the server
export default async function api(url, { body, ...options } = {}) {
  const response = await fetch(`/api${url}`, {
    ...options,
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error || 'Server is not available');
  return data;
}
