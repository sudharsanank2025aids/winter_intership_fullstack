import createOpenRouterClient from '../Config/openRouter.js';

export const askAi = async (req, res) => {
  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';

  if (!prompt || prompt.length > 4000) {
    return res.status(400).json({ message: 'Enter a prompt of up to 4000 characters.' });
  }

  try {
    const openRouter = createOpenRouterClient();
    const response = await openRouter.chat.completions.create({
      model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3-ultra-550b-a55b:free',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000,
    });
    const answer = response.choices[0]?.message?.content;

    if (typeof answer !== 'string' || !answer.trim()) {
      return res.status(502).json({ message: 'The AI service returned no answer.' });
    }

    return res.status(200).json({ answer });
  } catch (error) {
    console.error('AI request failed:', error instanceof Error ? error.message : 'Unknown error.');
    return res.status(502).json({ message: 'AI service failed. Please try again.' });
  }
};