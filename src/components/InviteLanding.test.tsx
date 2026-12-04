import { fireEvent, render, screen } from '@testing-library/react';
import InviteLanding from './InviteLanding';

describe('InviteLanding', () => {
  it('renders the anonymous landing content with sender and identity', () => {
    render(
      <InviteLanding
        senderName="Mika"
        anonymousPseudo="GhostNova"
        value=""
        onChange={vi.fn()}
        onSend={vi.fn()}
      />,
    );

    expect(screen.getByText('Envoie un message anonyme à @Mika')).toBeInTheDocument();
    expect(screen.getByText('Ton identité est totalement masquée.')).toBeInTheDocument();
    expect(screen.getByText('Tu écris en tant que')).toBeInTheDocument();
    expect(screen.getByText('GhostNova')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Envoyer anonymement' })).toBeDisabled();
  });

  it('forwards textarea changes and allows sending when input is filled', () => {
    const onChange = vi.fn();
    const onSend = vi.fn();

    render(
      <InviteLanding
        senderName="Mika"
        anonymousPseudo="GhostNova"
        value="Bonjour"
        onChange={onChange}
        onSend={onSend}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('Écris ton message ici…'), {
      target: { value: 'Bonjour à toi' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Envoyer anonymement' }));

    expect(onChange).toHaveBeenCalledWith('Bonjour à toi');
    expect(onSend).toHaveBeenCalledTimes(1);
  });

  it('shows sent feedback and friendly error when provided', () => {
    render(
      <InviteLanding
        senderName="Mika"
        anonymousPseudo="GhostNova"
        value="Salut"
        onChange={vi.fn()}
        onSend={vi.fn()}
        sent
        error="Connexion impossible. Verifie ton reseau puis reessaie."
      />,
    );

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Message envoyé anonymement')).toBeInTheDocument();
    expect(screen.getByText('@Mika pourra te répondre ici.')).toBeInTheDocument();
    expect(screen.getByText('Connexion impossible. Verifie ton reseau puis reessaie.')).toBeInTheDocument();
  });

  it('announces the 7-day rule before the first message', () => {
    render(
      <InviteLanding senderName="Mika" value="" onChange={vi.fn()} onSend={vi.fn()} />,
    );
    const notice = screen.getByRole('note');
    expect(notice).toHaveTextContent('pendant 7 jours');
    expect(notice).toHaveTextContent("télécharger l'app MystMe");
  });

  it('offers "Voir la discussion" to a visitor who already wrote', () => {
    const onOpen = vi.fn();
    render(
      <InviteLanding
        senderName="Mika"
        value=""
        onChange={vi.fn()}
        onSend={vi.fn()}
        existingConversation={{ onOpen, locked: false, remainingLabel: '4j 3h' }}
      />,
    );

    expect(screen.queryByPlaceholderText('Écris ton message ici…')).not.toBeInTheDocument();
    expect(screen.getByText('Encore 4j 3h pour discuter sur le site.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Voir la discussion' }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it('greys out "Voir la discussion" once the 7 days are over', () => {
    render(
      <InviteLanding
        senderName="Mika"
        value=""
        onChange={vi.fn()}
        onSend={vi.fn()}
        existingConversation={{ onOpen: vi.fn(), locked: true }}
        storeLink="https://store.example/app"
        transferCode="ABCD-2345"
      />,
    );

    expect(screen.getByRole('button', { name: 'Voir la discussion' })).toBeDisabled();
    expect(screen.getByText('Les 7 jours sont passés.')).toBeInTheDocument();
    expect(screen.getByText('ABCD-2345')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: "Télécharger l'app MystMe" })).toHaveAttribute('href', 'https://store.example/app');
  });
});
