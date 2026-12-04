import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the career operating system', () => {
    const { getAllByText, getByRole } = render(<App />);
    expect(getAllByText(/PathShaala/i).length).toBeGreaterThan(0);
    expect(getByRole('tablist', { name: /PathShaala Career Operating System Modules/i })).toBeInTheDocument();
  });
});
