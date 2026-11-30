import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import PortfolioHeader from '../components/portfolio/PortfolioHeader';
import Recommendations from '../components/portfolio/Recommendations';
import SelectedWork from '../components/portfolio/SelectedWork';
import OpportunityContact from '../components/portfolio/OpportunityContact';
import ProjectCaseStudy from '../pages/ProjectCaseStudy';
import ThankYou from '../pages/ThankYou';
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

  it('filters projects by independent and team work', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><SelectedWork /></MemoryRouter>);

    await user.click(screen.getByRole('button', { name: 'Independent' }));
    expect(screen.getByRole('heading', { name: 'StudyBuddy' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Purpool' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Team' }));
    expect(screen.getByRole('heading', { name: 'Purpool' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'StudyBuddy' })).not.toBeInTheDocument();
  });

  it('renders and opens the mobile navigation', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><PortfolioHeader /></MemoryRouter>);

    await user.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(screen.getByRole('dialog', { name: 'Navigation' })).toBeInTheDocument();
  });

  it('keeps autoplay enabled after manually selecting a recommendation', async () => {
    const user = userEvent.setup();
    render(<Recommendations />);

    await user.click(screen.getByRole('button', { name: 'Next recommendation' }));

    expect(screen.getByRole('button', { name: 'Pause automatic feedback rotation' })).toBeInTheDocument();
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
    expect(screen.getAllByText('*')).toHaveLength(4);
  });

  it('renders a valid project case study and its next project', () => {
    render(
      <MemoryRouter initialEntries={['/work/studybuddy']}>
        <Routes>
          <Route path="/work/:slug" element={<ProjectCaseStudy />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'StudyBuddy', level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The problem' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Next project: Purpool' })).toBeInTheDocument();
  });

  it('renders the invalid-project state', () => {
    render(
      <MemoryRouter initialEntries={['/work/not-a-project']}>
        <Routes>
          <Route path="/work/:slug" element={<ProjectCaseStudy />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Project not found.' })).toBeInTheDocument();
  });

  it('renders the thank-you fallback when no submission state exists', () => {
    render(
      <MemoryRouter initialEntries={['/thanks']}>
        <Routes>
          <Route path="/thanks" element={<ThankYou />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Let’s stay in touch.' })).toBeInTheDocument();
  });
});
