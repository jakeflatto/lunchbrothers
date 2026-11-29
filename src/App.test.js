import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';

describe('Lunch Brothers app', () => {
  it('renders the search form and first-use state', () => {
    render(React.createElement(App));
    expect(screen.getByText('Bringing you the tastiest in musical puns.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Enter Your Favorite Band' })).toBeInTheDocument();
    expect(screen.queryByText('Try one of these tasty puns:')).not.toBeInTheDocument();
  });

  it('shows compound puns for Arcade Fire', async () => {
    const user = userEvent.setup();
    render(React.createElement(App));

    await user.type(screen.getByRole('textbox', { name: 'Enter Your Favorite Band' }), 'Arcade Fire');
    await user.click(screen.getByRole('button', { name: 'Pun-ch it up!' }));

    expect(await screen.findByText('Arcade Fire Roasted Salsa')).toBeInTheDocument();
  });
});
