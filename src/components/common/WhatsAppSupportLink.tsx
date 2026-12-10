/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { buildWhatsAppHref } from '../../core/support';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

interface WhatsAppSupportLinkProps {
  phone?: string;
  message: string;
  label: string;
  variant?: 'primary' | 'outline' | 'dark' | 'subtle';
  className?: string;
}

export const WhatsAppSupportLink: React.FC<WhatsAppSupportLinkProps> = ({
  phone,
  message,
  label,
  variant = 'outline',
  className = '',
}) => {
  const href = buildWhatsAppHref(phone, message);

  const variantClasses: Record<NonNullable<WhatsAppSupportLinkProps['variant']>, string> = {
    primary:
      'min-h-[46px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#128C7E] px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-[#0E7468] transition-colors whitespace-nowrap shrink-0',
    outline:
      'min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#128C7E]/35 bg-[#ECFDF5] px-4 py-2 text-xs sm:text-sm font-bold text-[#0B5D4B] hover:bg-[#D1FAE5] transition-colors whitespace-nowrap shrink-0',
    dark:
      'min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-300/35 bg-white/10 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0',
    subtle:
      'min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 font-bold text-[#00843D] hover:text-[#006B31] hover:underline whitespace-nowrap shrink-0 px-1 sm:px-0',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantClasses[variant]} ${className}`.trim()}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
};
