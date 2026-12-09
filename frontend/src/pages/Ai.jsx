
import { useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Ai = () => {
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsLoading(true);
    setError('');
    setAnswer('');

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/ai/ask`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({ prompt }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || 'The AI request failed.'
        );
      }

      setAnswer(result.answer);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'The AI request failed.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="route-page ai-page">
      <p className="auth-eyebrow">AI assistant</p>

      <h1>Ask AI</h1>

      <p>
        Enter a question and get a response from the configured AI service.
      </p>

      <form className="ai-form" onSubmit={handleSubmit}>
        <label htmlFor="ai-prompt">Your question</label>

        <textarea
          id="ai-prompt"
          maxLength={4000}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="What would you like to ask?"
          required
          rows={5}
          value={prompt}
        />

        <button
          disabled={isLoading || !prompt.trim()}
          type="submit"
        >
          {isLoading ? 'Thinking...' : 'Ask AI'}
        </button>
      </form>

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}

      {answer && (
        <section className="ai-answer" aria-live="polite">
          {answer}
        </section>
      )}
    </main>
  );
};

export default Ai;
