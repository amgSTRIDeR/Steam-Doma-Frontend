import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import TextField from './TextField';

describe('TextField', () => {
  it('links the visible label to the input', () => {
    const onChange = vi.fn();
    render(<TextField label="Название игры" defaultValue="The Witcher 3" onChange={onChange} />);

    const input = screen.getByRole('textbox', { name: 'Название игры' });
    expect(input).toHaveValue('The Witcher 3');
    fireEvent.change(input, { target: { value: 'Elden Ring' } });
    expect(onChange).toHaveBeenCalled();
  });

  it('renders adornments and works without a visible label', () => {
    render(
      <TextField
        id="price"
        type="number"
        aria-label="Цена, USD"
        startAdornment="$"
        endAdornment={<button type="button">Очистить</button>}
        className="custom"
      />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Цена, USD' });
    expect(input).toHaveAttribute('id', 'price');
    expect(screen.getByText('$')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('button', { name: 'Очистить' })).toBeInTheDocument();
    expect(input.closest('.text-field')).toHaveClass('custom');
  });
});
