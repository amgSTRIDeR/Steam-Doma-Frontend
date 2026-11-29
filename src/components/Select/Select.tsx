import Icon from '../Icon/Icon';
import { type ChangeEvent, type SelectHTMLAttributes } from 'react';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string = string> extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'value' | 'onChange' | 'defaultValue'
> {
  options: readonly SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
}

export default function Select<T extends string = string>({
  options,
  value,
  onChange,
  label,
  className,
  id,
  ...rest
}: SelectProps<T>) {
  const classes = ['select', className].filter(Boolean).join(' ');

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value as T);
  };

  return (
    <div className="select">
      {label && (
        <label className="select__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="select__wrapper">
        <select id={id} className={classes} value={value} onChange={handleChange} {...rest}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="icon-chevron-down" className="select__icon" />
      </div>
    </div>
  );
}
