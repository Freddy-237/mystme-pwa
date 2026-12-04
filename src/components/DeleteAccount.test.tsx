import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DeleteAccount from './DeleteAccount';

describe('DeleteAccount', () => {
  it('names the app and shows the steps, what is kept and the contact', () => {
    render(<DeleteAccount />);
    expect(screen.getByRole('heading', { level: 1, name: 'Supprimer ton compte et tes données' })).toBeInTheDocument();
    expect(screen.getByText(/MystMe/, { selector: '.privacy-app' })).toBeInTheDocument();
    expect(screen.getByText(/Supprimer mon compte/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ce qui est conservé, et combien de temps' })).toBeInTheDocument();
    expect(screen.getAllByText(/freddywafo3@gmail\.com/).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: 'politique de confidentialité' })).toHaveAttribute('href', '/privacy');
  });
});
