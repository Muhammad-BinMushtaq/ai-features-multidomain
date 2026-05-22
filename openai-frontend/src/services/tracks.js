export async function generateTrack(prompt) {
  const endpoint = import.meta.env.VITE_TRACKS_API_URL;
  const apiKey = import.meta.env.VITE_TRACKS_API_KEY;

  if (!endpoint || !apiKey) {
    return {
      title: 'Soundtrack direction',
      status: 'brief-only',
      prompt,
      description: 'Add Tracks API credentials to generate playable audio.',
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  if (!response.ok) throw new Error('Tracks request failed');
  return response.json();
}
