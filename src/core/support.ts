/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const DEFAULT_WHATSAPP_NUMBER = '+967775575751';
const FALLBACK_WHATSAPP_DIGITS = '967775575751';

const ARABIC_DIGIT_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
};

function toAsciiDigits(value: string): string {
  return value.replace(/[٠-٩۰-۹]/g, (ch) => ARABIC_DIGIT_MAP[ch] ?? ch);
}

export function normalizeWhatsAppDigits(rawPhone?: string): string {
  const ascii = toAsciiDigits((rawPhone ?? '').trim());
  let digits = ascii.replace(/\D/g, '');
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }
  if (digits.length < 7) {
    return FALLBACK_WHATSAPP_DIGITS;
  }
  return digits;
}

export function formatWhatsAppDisplay(rawPhone?: string): string {
  return `+${normalizeWhatsAppDigits(rawPhone)}`;
}

export function buildWhatsAppHref(rawPhone: string | undefined, message: string): string {
  const digits = normalizeWhatsAppDigits(rawPhone);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildTeacherLoginSupportMessage(deviceId?: string): string {
  const base =
    'السلام عليكم، أحتاج مساعدة في دخول لوحة المعلم في «بوابة المتخصصة الذكية» (مدارس المتخصصة الأهلية).';
  if (!deviceId?.trim()) {
    return base;
  }
  return `${base}\nرقم جهازي: ${deviceId.trim()}`;
}

export function buildLandingContactMessage(): string {
  return 'السلام عليكم، أود التواصل والاستفسار بخصوص بوابة المتخصصة الذكية للتعلم التفاعلي — مدارس المتخصصة الأهلية.';
}

export function buildProfileHelpMessage(): string {
  return 'السلام عليكم، أحتاج مساعدة في إعداد ملف الطالب أو الدخول في بوابة المتخصصة الذكية — مدارس المتخصصة الأهلية.';
}

export function buildAdminSupportMessage(displayName?: string): string {
  const who = displayName?.trim() ? ` (${displayName.trim()})` : '';
  return `السلام عليكم، أحتاج دعماً فنياً بخصوص لوحة إدارة المناهج${who} في بوابة المتخصصة الذكية — مدارس المتخصصة الأهلية.`;
}

export function buildStudentSupportMessage(): string {
  return 'السلام عليكم، أود التواصل مع الدعم الفني في بوابة المتخصصة الذكية — مدارس المتخصصة الأهلية.';
}
