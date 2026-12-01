import type { ComponentProps } from 'react';

type FormProps = ComponentProps<'form'>;

export default function Form({ children, ...props }: FormProps) {
  return (
    <form {...props} className="form">
      {children}
    </form>
  );
}
