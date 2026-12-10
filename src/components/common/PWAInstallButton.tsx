/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'default' | 'hero' | 'subtle';
  label?: string;
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'default',
  label,
  className = '',
}) => {
  const { isInstallable, isInstalled, isIOS, isEmbedded, install } = usePWAInstall();
  const [guideMode, setGuideMode] = useState<'none' | 'ios' | 'browser'>('none');
  const [busy, setBusy] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      setBusy(true);
      try {
        const outcome = await install();
        if (outcome === 'unavailable') {
          setGuideMode(isIOS ? 'ios' : 'browser');
        }
      } finally {
        setBusy(false);
      }
      return;
    }

    if (isIOS) {
      setGuideMode('ios');
      return;
    }

    setGuideMode('browser');
  };

  const defaultText = isIOS ? 'تثبيت على آيفون' : 'تثبيت التطبيق';
  const buttonText = label ?? defaultText;

  const variantClasses =
    variant === 'hero'
      ? 'min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-[#F5CA7A]/55 bg-white/12 px-5 py-3 text-sm font-bold text-[#FAF9F5] hover:bg-white/20 transition-colors whitespace-nowrap shrink-0'
      : variant === 'subtle'
      ? 'min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-[#00843D] hover:bg-[#EAF4EE] transition-colors whitespace-nowrap shrink-0'
      : 'min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#E6E2D6] bg-white px-3.5 py-2 text-xs font-semibold text-[#00843D] hover:bg-[#EAF4EE] transition-colors whitespace-nowrap shrink-0';

  return (
    <>
      <button
        type="button"
        onClick={() => void handleInstallClick()}
        disabled={busy}
        className={`${variantClasses} ${className} disabled:opacity-60`}
      >
        <Download className="h-4 w-4 shrink-0" />
        <span>{busy ? 'جاري فتح نافذة التثبيت...' : buttonText}</span>
      </button>

      {guideMode === 'ios' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2E1E]/60 p-4 backdrop-blur-xs"
          onClick={() => setGuideMode('none')}
        >
          <div
            className="w-full max-w-sm max-h-[92dvh] overflow-y-auto overscroll-contain rounded-3xl border border-[#E6E2D6] bg-white p-6 text-right shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4EE] text-[#00843D]">
                  <Smartphone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#0B2E1E]">
                    تثبيت التطبيق على iPhone / iPad
                  </h3>
                  <p className="text-xs text-[#0B2E1E]/60">
                    يعمل بعدها كأيقونة مستقلة وبدون إنترنت
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideMode('none')}
                aria-label="إغلاق"
                className="rounded-lg p-1.5 text-[#0B2E1E]/60 hover:bg-[#FAF9F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 rounded-2xl border border-[#E6E2D6] bg-[#FAF9F5] p-4 text-sm text-[#0B2E1E]/85">
              <p className="leading-relaxed">
                لأن أجهزة Apple تتيح التثبيت عبر متصفح <strong>Safari</strong> فقط، اتبع الخطوتين التاليتين:
              </p>
              <ol className="space-y-2 text-xs sm:text-sm font-medium list-decimal list-inside">
                <li className="leading-relaxed">
                  اضغط على زر <strong className="inline-flex items-center gap-1 text-[#00843D]">المشاركة <Share className="h-3.5 w-3.5 inline" /></strong> في شريط متصفح Safari.
                </li>
                <li className="leading-relaxed">
                  مرّر للأسفل واختر <strong className="text-[#00843D]">إضافة إلى الشاشة الرئيسية</strong> ثم اضغط <strong>إضافة</strong>.
                </li>
              </ol>
            </div>

            <button
              type="button"
              onClick={() => setGuideMode('none')}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-[#00843D] py-2.5 text-sm font-bold text-white hover:bg-[#006B31] transition-colors"
            >
              فهمت، إغلاق
            </button>
          </div>
        </div>
      )}

      {guideMode === 'browser' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2E1E]/60 p-4 backdrop-blur-xs"
          onClick={() => setGuideMode('none')}
        >
          <div
            className="w-full max-w-md max-h-[92dvh] overflow-y-auto overscroll-contain rounded-3xl border border-[#E6E2D6] bg-white p-6 text-right shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4EE] text-[#00843D]">
                  <Download className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#0B2E1E]">
                    تثبيت بوابة المتخصصة الذكية كتطبيق
                  </h3>
                  <p className="text-xs text-[#0B2E1E]/60">
                    يعمل سريعاً من الشاشة الرئيسية ودون اتصال بالإنترنت
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideMode('none')}
                aria-label="إغلاق"
                className="rounded-lg p-1.5 text-[#0B2E1E]/60 hover:bg-[#FAF9F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 rounded-2xl border border-[#E6E2D6] bg-[#FAF9F5] p-4 text-xs sm:text-sm text-[#0B2E1E]/85 leading-relaxed">
              {isEmbedded ? (
                <p>
                  أنت تتصفح المنصة حالياً داخل نافذة معاينة مضمّنة، ولذلك يمنع المتصفح إظهار نافذة التثبيت التلقائية هنا. افتح رابط المنصة مباشرة في تبويب متصفح <strong>Chrome</strong> أو <strong>Edge</strong> وسيظهر لك التثبيت بضغطة زر واحدة.
                </p>
              ) : (
                <>
                  <p>
                    في متصفحات <strong>Chrome</strong> و<strong>Edge</strong> و<strong>أندرويد</strong>، يظهر لك مربع التثبيت المباشر فور توفره من المتصفح.
                  </p>
                  <p>
                    إذا لم يظهر تلقائياً الآن (أو تم إغلاقه سابقاً)، اضغط على أيقونة <strong>التثبيت</strong> في شريط العنوان أعلى المتصفح أو اختر <strong>تثبيت التطبيق / إضافة إلى الشاشة الرئيسية</strong> من قائمة المتصفح.
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setGuideMode('none')}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-[#00843D] py-2.5 text-sm font-bold text-white hover:bg-[#006B31] transition-colors"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-4 left-3 right-3 sm:left-4 sm:right-auto z-40 flex items-center justify-center sm:justify-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 shadow-md">
      <WifiOff className="h-4 w-4 shrink-0 text-amber-700" />
      <span>وضع عدم الاتصال — يعمل التطبيق محلياً بالكامل</span>
    </div>
  );
};
