/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useId } from 'react';

interface BrandMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

/**
 * الشعار الهندسي المستلهم مباشرةً من الشعار الرسمي لمدارس المتخصصة الأهلية:
 * كتاب مفتوح بالذهبي العنبري وقاعدة خضراء زمردية، تعلوه نواة المعرفة الخضراء
 * وتحيط بها أقواس الإشعاع الذهبية الصاعدة رمزاً للجودة والتميّز.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'h-9 w-9',
  variant = 'light',
}) => {
  const uid = useId().replace(/:/g, '');
  const arcGoldId = `mut_arc_${uid}`;
  const bookGoldId = `mut_book_${uid}`;
  const orbGradId = `mut_orb_${uid}`;
  const greenCover = variant === 'dark' ? '#1EB361' : '#00843D';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={arcGoldId} x1="16" y1="88" x2="90" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5CA7A" />
          <stop offset="55%" stopColor="#ECA832" />
          <stop offset="100%" stopColor="#DF8F14" />
        </linearGradient>
        <linearGradient id={bookGoldId} x1="10" y1="86" x2="110" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E69A19" />
          <stop offset="50%" stopColor="#F2B443" />
          <stop offset="100%" stopColor="#E09112" />
        </linearGradient>
        <radialGradient id={orbGradId} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor={variant === 'dark' ? '#36D47A' : '#00A34D'} />
          <stop offset="100%" stopColor={variant === 'dark' ? '#0C8A44' : '#006E32'} />
        </radialGradient>
      </defs>

      {/* الأقواس الشعاعية الذهبية المتدرجة الصاعدة فوق الكتاب */}
      <path
        d="M27 84 C19 72 13 61 11 54 C24 62 36 72 44 83 Z"
        fill="#F4C572"
        opacity="0.72"
      />
      <path
        d="M32 84 C21 66 19 47 21 36 C32 48 42 64 49 83 Z"
        fill="#F1B854"
        opacity="0.76"
      />
      <path
        d="M38 83 C28 59 31 35 37 21 C46 37 53 57 55 83 Z"
        fill="#ECA632"
        opacity="0.82"
      />
      <path
        d="M46 82 C40 53 46 28 57 14 C60 27 61 42 58 82 Z"
        fill={`url(#${arcGoldId})`}
        opacity="0.9"
      />
      {/* القوس الدائري المحتضن لنواة المعرفة */}
      <path
        d="M57 25 C77 24 91 40 84 61 C79 44 68 35 55 37 Z"
        fill="#F3BF65"
        opacity="0.85"
      />

      {/* نواة المعرفة الخضراء الزمردية */}
      <circle
        cx="63"
        cy="56"
        r="15.5"
        fill={`url(#${orbGradId})`}
        stroke={variant === 'dark' ? '#FAF9F5' : '#FFFFFF'}
        strokeWidth="3.5"
      />

      {/* صفحات الكتاب المفتوح الذهبية */}
      <path
        d="M12 91 L19 82 C36 79 50 81 60 87 C70 81 84 79 101 82 L108 91 C89 88 71 90 60 95 C49 90 31 88 12 91 Z"
        fill={`url(#${bookGoldId})`}
      />

      {/* غلاف الكتاب السفلي بالأخضر الزمردي */}
      <path
        d="M10 93 C30 90 48 92 60 97.5 C72 92 90 90 110 93 L112 96.5 C91 94 72 96.5 60 102.5 C48 96.5 29 94 8 96.5 Z"
        fill={greenCover}
      />
    </svg>
  );
};

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showSlogan?: boolean;
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  showSlogan = false,
  compact = false,
}) => {
  const titleColor = variant === 'dark' ? 'text-[#FAF9F5]' : 'text-[#0B2E1E]';
  const subColor = variant === 'dark' ? 'text-[#F3BE63]' : 'text-[#00843D]';
  const sloganColor = variant === 'dark' ? 'text-[#F5CA7A]' : 'text-[#B57409]';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0" dir="rtl">
      <BrandMark className={compact ? 'h-9 w-9 shrink-0' : 'h-11 w-11 shrink-0'} variant={variant} />
      <span className="flex flex-col leading-tight text-right">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${titleColor}`}
        >
          بوابة المتخصصة الذكية
        </span>
        <span className={`text-[10px] sm:text-[11px] font-bold ${subColor}`}>
          للتعلم التفاعلي · مدارس المتخصصة الأهلية
        </span>
        {showSlogan && (
          <span className={`mt-0.5 text-[11px] font-extrabold ${sloganColor}`}>
            المتخصصة .. للجودة عنوان
          </span>
        )}
      </span>
    </span>
  );
};
