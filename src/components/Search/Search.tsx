import { useState, type ChangeEventHandler } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../Icon/Icon';

export interface SearchProps {
  readonly value: string;
  readonly placeholder: string;
  readonly labelText?: string;
  readonly name: string;
  readonly onChangeHandler: ChangeEventHandler<HTMLInputElement>;
}

export default function Search({
  value,
  placeholder,
  name,
  labelText,
  onChangeHandler,
}: SearchProps) {
  const { t } = useTranslation();
  const [focused, setFocused] = useState(false);

  return (
    <div className="search">
      <label className="search__label" htmlFor={name}>
        {labelText}
      </label>
      <div className="search__input-wrapper">
        <Icon name="icon-search" className="search__icon" />
        <input
          value={value}
          className="search__input"
          type="search"
          id={name}
          name={name}
          placeholder={placeholder}
          onChange={onChangeHandler}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-describedby={focused ? `${name}-demo-notice` : undefined}
        />
        {focused && (
          <p id={`${name}-demo-notice`} className="search__notice" role="status">
            {t('search.demoNotice')}
          </p>
        )}
      </div>
    </div>
  );
}
