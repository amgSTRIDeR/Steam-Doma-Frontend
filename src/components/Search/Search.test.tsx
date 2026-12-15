import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '../../i18n/i18n';
import Search from './Search';

function ControlledSearch({
  onChangeHandler,
}: {
  readonly onChangeHandler: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const [value, setValue] = useState('');

  return (
    <Search
      value={value}
      name="game-search"
      labelText="Введите название игры"
      placeholder="Поиск по играм..."
      onChangeHandler={(event) => {
        setValue(event.target.value);
        onChangeHandler(event);
      }}
    />
  );
}

describe('Search', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ru');
  });

  function renderSearch(onChangeHandler: (event: ChangeEvent<HTMLInputElement>) => void) {
    return render(
      <I18nextProvider i18n={i18n}>
        <ControlledSearch onChangeHandler={onChangeHandler} />
      </I18nextProvider>,
    );
  }

  it('should call onChangeHandler when user types', async () => {
    const user = userEvent.setup();
    const onChangeHandler = vi.fn();

    renderSearch(onChangeHandler);

    const searchInput = screen.getByRole('searchbox', {
      name: 'Введите название игры',
    });

    await user.type(searchInput, 'abc');

    expect(onChangeHandler).toHaveBeenCalledTimes(3);
    expect(onChangeHandler).toHaveBeenLastCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({
          value: 'abc',
        }),
      }),
    );
  });

  it('shows a demo notice when the input receives focus', async () => {
    const user = userEvent.setup();
    renderSearch(vi.fn());

    await user.click(
      screen.getByRole('searchbox', {
        name: 'Введите название игры',
      }),
    );

    expect(screen.getByRole('status')).toHaveTextContent(
      'Поиск сейчас работает в демонстрационном режиме',
    );
  });
});
