export type TagVariant = 'accent' | 'active' | 'neutral' | 'success' | 'danger';

export function tagClassName(variant: TagVariant, className?: string) {
  return ['tag', `tag--${variant}`, className].filter(Boolean).join(' ');
}
