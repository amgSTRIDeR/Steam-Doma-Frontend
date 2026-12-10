export interface InputProps {
  readonly type?: InputType;
  readonly id: string;
  readonly className: string;
  readonly modifierClassName?: string;
  readonly value: string;
  readonly labelText: string;
  readonly maxLength?: number;
  readonly placeholder: string;
  readonly autoComplete?: string;
  readonly inputRef?: React.Ref<HTMLInputElement>;
  //readonly React.HTMLAttributes<HTMLInputElement>['inputMode'];
  readonly onChangeHandler: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export type InputType = 'text' | 'password' | 'search' | 'tel';

export default function Input({
  type = 'text',
  className,
  modifierClassName,
  id,
  value,
  labelText,
  maxLength,
  placeholder,
  autoComplete,
  inputRef,
  onChangeHandler,
}: InputProps) {
  return (
    <div className={`${className}__string ${modifierClassName ? modifierClassName : ''}`}>
      <label htmlFor={id} className={`${className}__label`}>
        {labelText}
      </label>
      <input
        ref={inputRef}
        type={type}
        className={`${className}__input`}
        id={id}
        name={id}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        autoComplete={autoComplete}
        /* inputMode={inputMode} */
        onChange={onChangeHandler}
      />
    </div>
  );
}
