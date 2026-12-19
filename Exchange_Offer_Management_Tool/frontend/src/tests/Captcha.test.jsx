import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import AlphabeticalCaptcha from '../components/AlphabeticalCaptcha';

describe('AlphabeticalCaptcha Component', () => {
  it('renders captcha input and reload button', () => {
    render(<AlphabeticalCaptcha onValidate={vi.fn()} />);

    expect(screen.getByPlaceholderText(/Enter letters shown/i)).toBeInTheDocument();
    expect(screen.getByTitle(/Change \/ Reload CAPTCHA code/i)).toBeInTheDocument();
  });

  it('triggers onValidate callback when user types', () => {
    const handleValidate = vi.fn();
    render(<AlphabeticalCaptcha onValidate={handleValidate} />);

    const input = screen.getByPlaceholderText(/Enter letters shown/i);
    fireEvent.change(input, { target: { value: 'ABCDE' } });

    expect(handleValidate).toHaveBeenCalled();
  });
});
