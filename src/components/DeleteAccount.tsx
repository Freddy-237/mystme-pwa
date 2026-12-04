import './PrivacyPolicy.css';

/**
 * Public account-deletion page (/supprimer-compte) — the URL given to Google
 * Play for "account deletion" and "data deletion". It must name the app,
 * show the steps clearly and say what is deleted or kept, and for how long.
 * Keep it in sync with the retention section of PrivacyPolicy.tsx.
 */
const CONTACT = 'freddywafo3@gmail.com';
const UPDATED_AT = '4 décembre 2026';

const SECTIONS: { title: string; body: string }[] = [
  {
    title: "Supprimer ton compte depuis l'application",
    body: "1. Ouvre MystMe.\n2. Va dans les Réglages.\n3. Touche « Supprimer mon compte », puis « Supprimer définitivement ».\n\nLa suppression est immédiate et ne peut pas être annulée.",
  },
  {
    title: "Tu n'as plus accès à l'application ?",
    body: `Écris à ${CONTACT} avec pour objet « Suppression de compte MystMe ». Indique ton lien MystMe (myst-me.com/…) ou l'email que tu avais ajouté à ton compte, pour que nous puissions le retrouver. Nous supprimons le compte sous 30 jours et te confirmons la suppression par email.`,
  },
  {
    title: 'Supprimer seulement certaines données',
    body: `Sans supprimer ton compte, tu peux dans l'application :\n• supprimer un message que tu as envoyé (appui long sur le message, puis « Supprimer pour tous ») ;\n• supprimer une discussion (menu de la discussion, puis « Supprimer cette discussion ») ;\n• effacer ta bio depuis ton profil.\n\nPour toute autre donnée (par exemple l'email ajouté à ton compte), écris à ${CONTACT} : nous la supprimons sous 30 jours.`,
  },
  {
    title: 'Ce qui est supprimé',
    body: 'Ton identifiant, ton pseudo, ton avatar, ta bio, ton email, ton lien, tes conversations, tes messages, tes photos, vidéos, audios et fichiers, et ton jeton de notification. Les conversations sont effacées aussi chez tes correspondants.',
  },
  {
    title: 'Ce qui est conservé, et combien de temps',
    body: '• Contenus signalés : une copie du message signalé et de quelques messages autour est gardée pour la modération, jusqu\'à 6 mois après la décision.\n• Sauvegardes de sécurité chiffrées : effacées au bout de 14 jours.\n• Compteurs anti-abus liés à l\'adresse IP : effacés au bout de 24 heures.\n\nRien d\'autre n\'est conservé.',
  },
  {
    title: 'Sessions ouvertes depuis le site',
    body: 'Si tu as écrit à quelqu\'un depuis le site sans installer l\'application, chaque conversation peut se poursuivre sur le site pendant 7 jours après ton premier message, puis elle y est bloquée. Ta session est effacée automatiquement avec ses conversations 30 jours après la fin de ta dernière conversation.',
  },
];

export default function DeleteAccount() {
  return (
    <div className="privacy-page">
      <main className="privacy">
        <h1 className="privacy-title">Supprimer ton compte et tes données</h1>
        <p className="privacy-app">MystMe — édité par Freddy2</p>
        {SECTIONS.map((section) => (
          <section key={section.title} className="privacy-section">
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
        <p className="privacy-updated">
          Plus de détails dans la <a href="/privacy">politique de confidentialité</a>. Dernière mise à jour : {UPDATED_AT}
        </p>
      </main>
    </div>
  );
}
