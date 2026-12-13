import { useEffect, useRef, useState } from 'react';

// Opening an exam downloads its questions. A late response must never
// navigate the student back after they leave the picker or change years.
export function useStudyLoader() {
  const active = useRef(null);
  const [pending, setPending] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => () => { active.current = null; }, []);

  function cancel() {
    active.current = null;
    setPending(null);
    setError('');
  }

  async function open(item, onReady) {
    const request = {};
    active.current = request;
    setPending(item.id);
    setError('');
    let data;
    try {
      data = await item.load();
    } catch {
      if (active.current !== request) return;
      cancel();
      setError(`Could not load ${item.title || item.name}. Try again or reload this page.`);
      return;
    }
    if (active.current !== request) return;
    cancel();
    onReady(data);
  }

  return { pending, error, open, cancel };
}
