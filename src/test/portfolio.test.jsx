import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import PortfolioHeader from '../components/portfolio/PortfolioHeader';
import SelectedWork from '../components/portfolio/SelectedWork';
import OpportunityContact from '../components/portfolio/OpportunityContact';
import { setTheme } from '../theme';

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.dataset.theme = 'dark';
});

describe('portfolio essentials', () => {
  it('renders project cards and case-study links', () => {
    render(<MemoryRouter><SelectedWork /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'StudyBuddy' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Case study/i })).toHaveLength(3);
  });

  it('renders and opens the mobile navigation', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><PortfolioHeader /></MemoryRouter>);

    await user.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(screen.getByRole('dialog', { name: 'Navigation' })).toBeInTheDocument();
  });

  it('changes the saved and active theme', async () => {
    const user = userEvent.setup();
    setTheme('dark');
    render(<MemoryRouter><PortfolioHeader /></MemoryRouter>);

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('renders required contact fields', () => {
    render(<MemoryRouter><OpportunityContact /></MemoryRouter>);
    expect(screen.getByRole('textbox', { name: 'Name' })).toBeRequired();
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeRequired();
    expect(screen.getByRole('textbox', { name: 'Message' })).toBeRequired();
  });
});
