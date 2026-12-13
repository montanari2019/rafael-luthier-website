import type { AnchorHTMLAttributes } from 'react';

import { glassStyles } from '~/components/Glass';
import Icon, { type IconNameType } from '~/components/Icon';
import classNames from '~/utils/classNames';

import styles from './styles.module.css';

export type ButtonPropsType = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'style' | 'href'> & {
  href: string;
  variant?: 'primary' | 'plain' | 'dark' | 'glass';
  size?: 'md' | 'lg';
  icon?: IconNameType;
};

/** Botão em forma de link. Links http(s) abrem em nova aba. */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...props
}: ButtonPropsType) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={classNames(
        styles.button,
        styles[variant],
        size === 'lg' && styles.large,
        variant === 'glass' && classNames(glassStyles.glass, glassStyles.onColor),
        className,
      )}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      {...props}
    >
      {icon && <Icon name={icon} />}
      {children}
    </a>
  );
}
