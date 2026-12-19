import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import CoachBerthMap from '../components/CoachBerthMap';

describe('CoachBerthMap Component', () => {
  it('renders all Indian Railways coach berth categories', () => {
    render(<CoachBerthMap selectedBerth="" onSelectBerth={vi.fn()} />);

    expect(screen.getByText(/Lower Berth \(LB\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Side Lower \(SL\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Middle Berth \(MB\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Upper Berth \(UB\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Side Upper \(SU\)/i)).toBeInTheDocument();
  });

  it('calls onSelectBerth when user clicks on a berth card', () => {
    const handleSelect = vi.fn();
    render(<CoachBerthMap selectedBerth="" onSelectBerth={handleSelect} />);

    const lowerBerthCard = screen.getByText(/Lower Berth \(LB\)/i).closest('div[role="button"]') || screen.getByText(/Lower Berth \(LB\)/i);
    fireEvent.click(lowerBerthCard);

    expect(handleSelect).toHaveBeenCalledWith('Lower');
  });
});
