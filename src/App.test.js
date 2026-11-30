import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App.jsx';
import usePunSearch from './hooks/usePunSearch.js';
import ResultsPanel from './components/ResultsPanel.jsx';

vi.mock('./hooks/usePunSearch.js', () => ({
  default: vi.fn(),
}));

describe('Lunch Brothers app', () => {
  it('shows only the full results loading state while searching', () => {
    render(React.createElement(ResultsPanel, {
      bandName: 'Arcade Fire',
      homophonicPuns: [],
      compoundPuns: ['Arcade Fire Roasted Salsa'],
      loading: true,
      rhymeError: '',
      noResults: false,
      onRetry: vi.fn(),
    }));

    expect(screen.getByRole('progressbar', { name: 'Loading pun results' })).toBeInTheDocument();
    expect(screen.queryByText('Arcade Fire Roasted Salsa')).not.toBeInTheDocument();
    expect(screen.queryByText('Homophonic puns')).not.toBeInTheDocument();
    expect(screen.queryByText('Compound puns')).not.toBeInTheDocument();
  });
  it('renders the search form and first-use state', () => {
    render(React.createElement(App));
    expect(screen.getByText('Bringing you the tastiest in musical puns.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Enter Your Favorite Band' })).toBeInTheDocument();
    expect(screen.queryByText('Try one of these tasty puns:')).not.toBeInTheDocument();
  });

  it('shows a loading spinner while searching', async () => {
    usePunSearch.mockReturnValue(new Promise(() => {}));
    const user = userEvent.setup();
    render(React.createElement(App));

    await user.type(screen.getByRole('textbox', { name: 'Enter Your Favorite Band' }), 'Arcade Fire');
    await user.click(screen.getByRole('button', { name: 'Pun-ch it up!' }));

    expect(screen.getByRole('progressbar', { name: 'Loading pun results' })).toBeInTheDocument();
    expect(screen.queryByText('Sorry, we couldn\'t find any tasty puns. Please try another selection.')).not.toBeInTheDocument();
  });

  it('shows compound puns for Arcade Fire', async () => {
    usePunSearch.mockResolvedValue({
      homophonicPuns: [],
      compoundPuns: ['Arcade Fire Roasted Salsa'],
      rhymeError: '',
    });
    const user = userEvent.setup();
    render(React.createElement(App));

    await user.type(screen.getByRole('textbox', { name: 'Enter Your Favorite Band' }), 'Arcade Fire');
    await user.click(screen.getByRole('button', { name: 'Pun-ch it up!' }));

    expect(await screen.findByText('Arcade Fire Roasted Salsa')).toBeInTheDocument();
  });
});
