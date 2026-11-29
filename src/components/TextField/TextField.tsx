import { useId, type InputHTMLAttributes, type ReactNode } from 'react';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label?: ReactNode;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  className?: string;
  inputClassName?: string;
}

export default function TextField({
  label,
  startAdornment,
  endAdornment,
  className,
  inputClassName,
  id,
  type = 'text',
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={['text-field', className].filter(Boolean).join(' ')}>
      {label != null && (
        <label className="text-field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className="text-field__control">
        {startAdornment != null && (
          <span className="text-field__adornment" aria-hidden="true">
            {startAdornment}
          </span>
        )}
        <input
          id={inputId}
          type={type}
          className={['text-field__input', inputClassName].filter(Boolean).join(' ')}
          {...inputProps}
        />
        {endAdornment}
      </div>
    </div>
  );
}
