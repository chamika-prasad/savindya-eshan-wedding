import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { useReveal } from '../hooks';

/**
 * Wraps children in a scroll-triggered fade/rise. Polymorphic: pass
 * `as="li"` (or any intrinsic tag) and you still get that tag's props
 * type-checked.
 */
export type RevealProps<T extends ElementType = 'div'> = {
  as?: T;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>;

export default function Reveal<T extends ElementType = 'div'>({
  as,
  className = '',
  children,
  ...rest
}: RevealProps<T>) {
  const [ref, visible] = useReveal();
  const Tag = (as ?? 'div') as ElementType;

  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
