import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import App from './App.jsx';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('TaskFlow dashboard', () => {
  it('renders the dashboard and initial tasks', () => {
    render(<App />);
    expect(screen.getByText('My tasks')).toBeInTheDocument();
    expect(screen.getByText('Prepare project kickoff')).toBeInTheDocument();
    expect(screen.getByText('Set up CI workflow')).toBeInTheDocument();
  });
});