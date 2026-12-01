import { getStoreLink } from '../services/helpers';
import './NoInvite.css';

/**
 * Shown when someone visits the PWA domain directly (no invite link).
 * Redirects them to download the app.
 */
export default function NoInvite() {
  const storeLink = getStoreLink();

  return (
    <div className="no-invite">
      <div className="no-invite-card">
        <div className="no-invite-logo">
          <img className="no-invite-logo-icon" src="/mystme-icon.svg" alt="" />
        </div>
        <h1>MystMe</h1>
        <p>Envoie et reçois des messages anonymes.</p>
        <a className="no-invite-cta" href={storeLink} target="_blank" rel="noopener noreferrer">
          Télécharger l'app
        </a>
      </div>
    </div>
  );
}
