import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button';

describe('Button', () => {
  it('renders a primary button by default and handles clicks', () => {
    const onClick = vi.fn();
    render(
      <Button icon="icon-cart" onClick={onClick}>
        В корзину
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'В корзину' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('button', 'button--primary', 'button--md');
    expect(button.querySelector('svg')).toBeInTheDocument();

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('supports variants, sizes, icon-only and full-width layouts', () => {
    render(
      <>
        <Button variant="secondary" size="lg" fullWidth className="extra">
          Изменить игру
        </Button>
        <Button variant="ghost" size="sm" icon="icon-close" iconOnly aria-label="Закрыть">
          hidden
        </Button>
      </>,
    );

    expect(screen.getByRole('button', { name: 'Изменить игру' })).toHaveClass(
      'button--secondary',
      'button--lg',
      'button--full-width',
      'extra',
    );
    const iconButton = screen.getByRole('button', { name: 'Закрыть' });
    expect(iconButton).toHaveClass('button--ghost', 'button--icon-only');
    expect(iconButton).not.toHaveTextContent('hidden');
  });
});
