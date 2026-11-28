import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { tagClassName, type TagVariant } from './tagClassName';

export type { TagVariant };

interface TagBaseProps {
  variant?: TagVariant;
  className?: string;
  children: ReactNode;
}

interface StaticTagProps extends TagBaseProps {
  pressed?: undefined;
  onClick?: undefined;
}

interface ToggleTagProps
  extends TagBaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  pressed: boolean;
}

export type TagProps = StaticTagProps | ToggleTagProps;

export default function Tag(props: TagProps) {
  if (props.pressed === undefined) {
    const { variant = 'neutral', className, children } = props;
    return <span className={tagClassName(variant, className)}>{children}</span>;
  }

  const { variant = 'neutral', className, children, pressed, type = 'button', ...rest } = props;
  return (
    <button
      type={type}
      className={tagClassName(pressed ? 'active' : variant, `tag--interactive ${className ?? ''}`)}
      aria-pressed={pressed}
      {...rest}
    >
      {children}
    </button>
  );
}
