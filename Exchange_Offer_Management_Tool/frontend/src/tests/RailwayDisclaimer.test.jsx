import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import RailwayDisclaimer from '../components/RailwayDisclaimer';

describe('RailwayDisclaimer Component', () => {
  it('renders collapsed notice initially and expands on click', () => {
    render(<RailwayDisclaimer />);

    // Initially collapsed
    expect(screen.getByText(/Indian Railways Act, 1989 Statutory Notice:/i)).toBeInTheDocument();
    expect(screen.queryByText(/Strict Non-Commercial Policy:/i)).not.toBeInTheDocument();

    // Click toggle button
    const toggleBtn = screen.getByRole('button', { name: /View Guidelines/i });
    fireEvent.click(toggleBtn);

    // Now expanded
    expect(screen.getByText(/Strict Non-Commercial Policy:/i)).toBeInTheDocument();
    expect(screen.getByText(/Hide Guidelines/i)).toBeInTheDocument();
  });
});
