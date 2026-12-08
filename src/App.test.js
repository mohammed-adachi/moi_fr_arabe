import { render, screen } from '@testing-library/react';
import Footer from './components/Footer';

test("affiche le nom du propriétaire dans le pied de page", () => {
  render(<Footer />);
  expect(screen.getAllByText(/عبد الله بوزيان/).length).toBeGreaterThan(0);
});
