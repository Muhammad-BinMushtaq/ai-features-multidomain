const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

export async function generateText({ prompt, tool, creativity = 'Creative', action = '' }) {
  const temperature = { Conservative: 0.35, Balanced: 0.65, Creative: 0.85, Wild: 1.05 }[creativity] ?? 0.85;
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    return `# ${tool.name}\n\n${action ? `Applied direction: **${action}**.\n\n` : ''}This is a local testing draft for: ${prompt}\n\nAdd your Groq key to generate live AI results.`;
  }

  const response = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      temperature,
      max_tokens: 1800,
      messages: [{
        role: 'user',
        content: [
          'Act as a premium AI creative partner inside Creative Studio.',
          `Mode: ${tool.name}.`,
          `Purpose: ${tool.description}`,
          `Creativity: ${creativity}.`,
          action ? `Revision action: ${action}.` : 'Improve weak prompts before answering.',
          'Write with taste, emotional clarity, cinematic detail, and practical structure.',
          '',
          prompt,
        ].join('\n'),
      }],
    }),
  });

  if (!response.ok) throw new Error('Groq request failed');
  const data = await response.json();
  return data.choices?.[0]?.message?.content || 'No text was returned.';
}
