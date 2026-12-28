import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('shows the staff sign-in gate before the dashboard', () => {
  render(<App />);
  expect(screen.getByText(/staff sign-in/i)).toBeTruthy();
  expect(screen.getByRole('button', { name: /open dashboard/i })).toBeTruthy();
});
