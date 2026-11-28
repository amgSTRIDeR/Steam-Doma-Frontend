import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import '../../i18n/i18n';
import i18n from '../../i18n/i18n';
import { mockDialog } from '../../test/dialog';
import Components from './Components';

let restoreDialog: () => void;

beforeEach(async () => {
  await i18n.changeLanguage('ru');
  restoreDialog = mockDialog();
});

afterEach(() => {
  restoreDialog();
});

function renderPage() {
  return render(
    <MemoryRouter>
      <Components />
    </MemoryRouter>,
  );
}

describe('Components page', () => {
  it('renders the components showcase sections', () => {
    renderPage();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('UI Components');
    for (const heading of [
      'Кнопки',
      'Статусы и фильтры',
      'Поля и формы',
      'Карточки каталога',
      'Модальные окна',
    ]) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
    }
    expect(screen.getByRole('textbox', { name: 'Название игры' })).toHaveValue(
      'The Witcher 3: Wild Hunt',
    );
    expect(screen.getAllByRole('article')).toHaveLength(5);
  });

  it('toggles platform tags and clears the search field', () => {
    renderPage();

    const platforms = screen.getByRole('group', { name: 'Платформы' });
    const linux = within(platforms).getByRole('button', { name: 'Linux' });
    fireEvent.click(linux);
    expect(linux).toHaveAttribute('aria-pressed', 'true');

    const search = screen.getByRole('searchbox', { name: 'Поиск' });
    fireEvent.change(search, { target: { value: 'Elden' } });
    fireEvent.click(screen.getByRole('button', { name: 'Очистить поиск' }));
    expect(search).toHaveValue('');
  });

  it('opens game details from a card and adds the game to the demo cart', () => {
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: 'Elden Ring' }));
    const dialog = screen.getByRole('dialog', { name: 'Elden Ring' });
    expect(within(dialog).getByText('FromSoftware, Inc.')).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: 'В корзину' }));
    expect(within(dialog).getByRole('status')).toHaveTextContent('«Elden Ring» добавлена');

    fireEvent.click(within(dialog).getByRole('button', { name: 'Закрыть информацию об игре' }));
    expect(dialog).not.toHaveAttribute('open');
  });

  it('applies filters from the filter modal', () => {
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: 'Фильтры' }));
    const dialog = screen.getByRole('dialog', { name: 'Фильтры' });
    const genres = within(dialog).getByRole('group', { name: 'Жанры' });
    fireEvent.click(within(genres).getByRole('button', { name: 'RPG' }));
    fireEvent.click(within(dialog).getByRole('button', { name: 'Применить' }));

    expect(dialog).not.toHaveAttribute('open');
    const summary = screen
      .getAllByText('Выбрано: 1')
      .filter((element) => !element.closest('dialog'));
    expect(summary).toHaveLength(1);
  });
});
