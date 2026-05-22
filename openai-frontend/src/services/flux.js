export async function generateFluxImage(prompt) {
  const endpoint = import.meta.env.VITE_FLUX_API_URL;
  const apiKey = import.meta.env.VITE_FLUX_API_KEY;

  if (!endpoint || !apiKey) {
    return {
      url: `https://placehold.co/1200x800/101010/f5f5f5?text=${encodeURIComponent('AI Artwork Preview')}`,
      provider: 'local-preview',
      prompt,
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  if (!response.ok) throw new Error('Flux request failed');
  return response.json();
}
