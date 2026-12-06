import React from 'react';
import { AppRoute, useRouter } from '../../context/RouterContext';

export function FuturesArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-arrow-down-right"
      aria-hidden="true"
    >
      <path d="m7 7 10 10" />
      <path d="M17 7v10H7" />
    </svg>
  );
}

interface FuturesPrimaryButtonProps {
  label: string;
  href: string;
  className?: string;
  external?: boolean;
  onInternalNavigate?: (path: AppRoute, hash?: string) => void;
}

export function FuturesPrimaryButton({
  label,
  href,
  className = '',
  external = true,
  onInternalNavigate,
}: FuturesPrimaryButtonProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (external) return;
    e.preventDefault();
    if (onInternalNavigate) {
      onInternalNavigate('/', '');
      return;
    }
    navigate('/futures');
  };

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      className={`primary-btn w-inline-block ${className}`.trim()}
    >
      <div className="button-text-wrap is-1">
        <div className="butto-text">{label}</div>
        <div className="button-icon is-1 w-embed">
          <FuturesArrowIcon />
        </div>
      </div>
      <div className="button-text-wrap is-2">
        <div className="button-icon is-2 w-embed">
          <FuturesArrowIcon />
        </div>
        <div className="butto-text is-sec">{label}</div>
      </div>
      <div className="button-background" />
    </a>
  );
}

interface FuturesSecondaryButtonProps {
  label: string;
  href: string;
  external?: boolean;
}

export function FuturesSecondaryButton({
  label,
  href,
  external = true,
}: FuturesSecondaryButtonProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="button-secondary w-inline-block"
    >
      <div className="button-text-02">{label}</div>
      <div className="button-text-02 is-absolute">{label}</div>
    </a>
  );
}
