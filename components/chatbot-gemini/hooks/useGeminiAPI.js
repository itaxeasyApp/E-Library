"use client";

import { useCallback, useState } from 'react';

const useGeminiAPI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessageToGemini = useCallback(async (message, history = [], context = '') => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          history,
          context,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || 'Failed to get response from chat API.');
      }

      return data.text || 'I could not generate a response.';
    } catch (err) {
      const message = err?.message || 'Chat request failed.';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    sendMessageToGemini,
    loading,
    error,
  };
};

export default useGeminiAPI;
