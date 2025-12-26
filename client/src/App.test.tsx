import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { SessionProvider } from './context/session';

test('renders chat landing page', () => {
  render(
    <MemoryRouter>
      <SessionProvider>
        <App />
      </SessionProvider>
    </MemoryRouter>
  );

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: /conversational ai chatbot/i,
    })
  ).toBeInTheDocument();
});
