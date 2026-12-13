import { clearToken } from '../auth';

export default function ProfileRetry({ onRetry }) {
  return (
    <div className="screen entry-screen">
      <div className="entry-card" role="alert">
        <p>We couldn't load your profile. Check your connection and try again.</p>
        <button className="btn-google" type="button" onClick={onRetry}>Try again</button>
        <button className="btn-guest" type="button" onClick={() => {
          clearToken();
          window.location.replace('/');
        }}>Sign out</button>
      </div>
    </div>
  );
}
