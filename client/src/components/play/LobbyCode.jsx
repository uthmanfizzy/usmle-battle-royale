import { useEffect, useState } from 'react';

export default function LobbyCode({ code }) {
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setMessage('Copied');
    } catch {
      setMessage('Select the code to copy it manually.');
    }
  }

  return (
    <>
      <div className="lobby-code-box">
        <span className="lobby-code-text" style={{ userSelect: 'text' }}>{code}</span>
        <button type="button" className="lobby-copy-btn" onClick={copy}>Copy</button>
      </div>
      {message && <p className="lobby-code-label" role="status">{message}</p>}
    </>
  );
}
