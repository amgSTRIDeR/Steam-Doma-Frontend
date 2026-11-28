import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockDialog } from '../../test/dialog';
import Modal from './Modal';

let restoreDialog: () => void;

beforeEach(() => {
  restoreDialog = mockDialog();
});

afterEach(() => {
  restoreDialog();
});

function renderModal(open = true, onClose = vi.fn()) {
  const result = render(
    <Modal open={open} onClose={onClose} title="Заголовок" closeLabel="Закрыть" footer="Футер">
      <p>Содержимое</p>
    </Modal>,
  );
  return { ...result, onClose };
}

describe('Modal', () => {
  it('opens as a labelled dialog with body and footer', () => {
    renderModal();

    const dialog = screen.getByRole('dialog', { name: 'Заголовок' });
    expect(dialog).toHaveAttribute('open');
    expect(within(dialog).getByText('Содержимое')).toBeInTheDocument();
    expect(within(dialog).getByText('Футер')).toBeInTheDocument();
  });

  it('closes via the close button, Escape and backdrop click only', () => {
    const { onClose } = renderModal();
    const dialog = screen.getByRole('dialog', { name: 'Заголовок' });

    fireEvent.click(within(dialog).getByRole('button', { name: 'Закрыть' }));
    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    expect(onClose).toHaveBeenCalledTimes(2);

    fireEvent.pointerDown(dialog);
    fireEvent.click(within(dialog).getByText('Содержимое'));
    expect(onClose).toHaveBeenCalledTimes(2);

    fireEvent.pointerDown(dialog);
    fireEvent.click(dialog);
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('locks page scroll while open and closes the dialog when `open` turns false', () => {
    document.body.style.overflow = 'auto';
    const { rerender, onClose } = renderModal();
    expect(document.body.style.overflow).toBe('hidden');

    rerender(
      <Modal open={false} onClose={onClose} title="Заголовок" closeLabel="Закрыть">
        <p>Содержимое</p>
      </Modal>,
    );

    expect(document.body.style.overflow).toBe('auto');
    expect(screen.getByRole('dialog', { hidden: true })).not.toHaveAttribute('open');
  });
});
