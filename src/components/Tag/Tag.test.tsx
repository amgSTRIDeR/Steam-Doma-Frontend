import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Tag from './Tag';

describe('Tag', () => {
  it('renders a static tag with the requested variant', () => {
    render(<Tag variant="success">Оплачено</Tag>);

    const tag = screen.getByText('Оплачено');
    expect(tag.tagName).toBe('SPAN');
    expect(tag).toHaveClass('tag', 'tag--success');
  });

  it('defaults to the neutral variant', () => {
    render(<Tag>Один игрок</Tag>);
    expect(screen.getByText('Один игрок')).toHaveClass('tag--neutral');
  });

  it('renders a toggle button that switches to the active look when pressed', () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Tag pressed={false} onClick={onClick}>
        Windows
      </Tag>,
    );

    const button = screen.getByRole('button', { name: 'Windows' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveClass('tag--neutral', 'tag--interactive');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Tag pressed onClick={onClick}>
        Windows
      </Tag>,
    );
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveClass('tag--active');
  });
});
