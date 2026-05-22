export async function generateSdxlImage(prompt) {
  const endpoint = import.meta.env.VITE_SDXL_API_URL;
  const apiKey = import.meta.env.VITE_SDXL_API_KEY;

  if (!endpoint || !apiKey) {
    return {
      url: `https://placehold.co/1200x800/f4f1ea/111111?text=${encodeURIComponent('SDXL Scene Preview')}`,
      provider: 'local-preview',
      prompt,
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  if (!response.ok) throw new Error('SDXL request failed');
  return response.json();
}
