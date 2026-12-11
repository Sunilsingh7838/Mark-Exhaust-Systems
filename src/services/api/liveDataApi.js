const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getLiveMachineData(machineId, { signal } = {}) {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL is not configured.');
  }

  const baseUrl = API_BASE_URL.replace(/\/+$/, '');
  const response = await fetch(
    `${baseUrl}/dashboard/search/${encodeURIComponent(machineId)}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Live data request failed with status ${response.status}.`);
  }

  const result = await response.json();
  if (!result.body || typeof result.body !== 'object') {
    throw new Error(result.message || 'The live data response did not contain machine data.');
  }

  return result.body;
}
