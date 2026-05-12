import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatusPill } from './StatusPill';

describe('StatusPill', () => {
  it('renders the status text', () => {
    render(<StatusPill value="pending" />);
    expect(screen.getByText('pending')).toBeInTheDocument();
  });
});
