/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Crown,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { resolvePublicAsset } from '../../core/media';
import type { FullAppState } from '../../core/storage';
import {
  buildProfileHelpMessage,
  buildTeacherLoginSupportMessage,
} from '../../core/support';
import type { StudentProfile } from '../../core/types';
import { BrandLogo, BrandMark } from '../common/BrandLogo';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { PWAInstallButton } from '../common/PWAInstallButton';
import { WhatsAppSupportLink } from '../common/WhatsAppSupportLink';

export const STUDENT_AVATARS: Array<{
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'compass', label: 'مستكشف', icon: Compass },
  { id: 'book', label: 'قارئ', icon: BookOpen },
  { id: 'star', label: 'نجم', icon: Star },
  { id: 'crown', label: 'متميز', icon: Crown },
  { id: 'sparkles', label: 'مبدع', icon: Sparkles },
  { id: 'award', label: 'بطل', icon: Award },
];

export function getAvatarIcon(avatarId?: string) {
  return STUDENT_AVATARS.find((a) => a.id === avatarId)?.icon ?? Compass;
}

interface ProfileSetupGateProps {
  state: FullAppState;
  onEnterAsExistingProfile: (params: {
    profile: StudentProfile;
    rememberChoice: boolean;
  }) => Promise<void>;
  onCreateAndEnterProfile: (params: {
    name: string;
    avatarId: string;
    subjectId?: string;
    gradeId?: string;
    rememberChoice: boolean;
  }) => Promise<void>;
  onDeleteProfile: (profileId: string) => Promise<void>;
  onEnterAdmin: () => void;
  onBackToLanding: () => void;
}

export const ProfileSetupGate: React.FC<ProfileSetupGateProps> = ({
  state,
  onEnterAsExistingProfile,
  onCreateAndEnterProfile,
  onDeleteProfile,
  onEnterAdmin,
  onBackToLanding,
}) => {
  const [showNewForm, setShowNewForm] = useState(state.profiles.length === 0);
  const [name, setName] = useState('');
  const [avatarId, setAvatarId] = useState('compass');
  const [selectedSubjectId, setSelectedSubjectId] = useState(state.subjects[0]?.id ?? '');
  const [selectedGradeId, setSelectedGradeId] = useState(state.grades[0]?.id ?? '');
  const [rememberChoice, setRememberChoice] = useState(Boolean(state.settings.skipWelcomeGate));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<StudentProfile | null>(null);
  const [imgError, setImgError] = useState(false);

  const gradesForSelectedSubject = useMemo(() => {
    return state.grades.filter((g) => g.subjectId === selectedSubjectId);
  }, [selectedSubjectId, state.grades]);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('من فضلك اكتب اسمك أولاً للبدء.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await onCreateAndEnterProfile({
        name: name.trim(),
        avatarId,
        subjectId: selectedSubjectId || state.subjects[0]?.id,
        gradeId: selectedGradeId || gradesForSelectedSubject[0]?.id,
        rememberChoice,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-dvh bg-[#FAF9F5] text-[#0B2E1E] flex flex-col">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E6E2D6] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-6 px-3 sm:px-4 py-2.5 sm:py-3">
          <button
            type="button"
            onClick={onBackToLanding}
            className="min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0"
          >
            <BrandLogo variant="light" compact />
          </button>

          <button
            type="button"
            onClick={onBackToLanding}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-xs sm:text-sm font-semibold text-[#0B2E1E]/75 hover:text-[#00843D] whitespace-nowrap shrink-0"
          >
            <ArrowRight className="h-4 w-4 shrink-0" />
            <span className="sm:hidden">رجوع</span>
            <span className="hidden sm:inline">العودة لصفحة الترحيب</span>
          </button>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onEnterAdmin}
              className="min-h-[44px] inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-[#005C2E] px-3 sm:px-4 py-2 text-xs font-bold text-[#FAF9F5] hover:bg-[#004522] transition-colors whitespace-nowrap shrink-0"
            >
              {state.settings.adminPinEnabled && <Lock className="h-3.5 w-3.5 text-[#F5CA7A]" />}
              <span>دخول المعلم</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-3 sm:px-4 py-6 sm:py-10 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto w-full max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Primary Column: Profile Setup & Saved Profiles */}
            <section className="lg:col-span-7 rounded-3xl border border-[#E6E2D6] bg-white p-5 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold text-[#00843D]">
                    بوابة إعداد الملف الشخصي · حفظ محلي على هذا الجهاز
                  </p>
                  <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0B2E1E]">
                    جهّز ملفك في بوابة المتخصصة الذكية
                  </h1>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#0B2E1E]/70">
                    اختر ملفك التعليمي المحفوظ لتتابع من حيث توقفت، أو أنشئ بطاقة طالب جديدة تحفظ نقاطك وشاراتك بشكل مستقل.
                  </p>
                </div>

                {/* Saved Profiles */}
                {!showNewForm && state.profiles.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-sm font-bold text-[#0B2E1E]">
                        ملفات الطلاب المحفوظة
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          setShowNewForm(true);
                          setError(null);
                        }}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-xs font-bold text-[#00843D] hover:underline whitespace-nowrap shrink-0"
                      >
                        <UserPlus className="h-4 w-4" />
                        إضافة طالب جديد
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {state.profiles.map((profile) => {
                        const AvatarIcon = getAvatarIcon(profile.avatarId);
                        const isActive = state.profile.id === profile.id;
                        return (
                          <div
                            key={profile.id}
                            className={`rounded-2xl border p-4 transition-colors ${
                              isActive
                                ? 'border-[#00843D] bg-[#EAF4EE]'
                                : 'border-[#E6E2D6] bg-[#FAF9F5] hover:border-[#00843D]'
                            }`}
                          >
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() =>
                                onEnterAsExistingProfile({ profile, rememberChoice })
                              }
                              className="w-full flex items-center gap-3.5 text-right"
                            >
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#E6E2D6] text-[#00843D]">
                                <AvatarIcon className="h-6 w-6" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="font-display text-base font-bold text-[#0B2E1E] truncate">
                                  {profile.name}
                                </p>
                                <p className="text-xs text-[#0B2E1E]/65 tabular-nums">
                                  {profile.totalPoints} نقطة · {profile.currentStreakDays} يوم مواظبة
                                </p>
                              </div>
                              <ArrowLeft className="h-4 w-4 shrink-0 text-[#00843D]" />
                            </button>

                            {profile.id !== 'default' && (
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(profile)}
                                className="mt-1 min-h-[36px] inline-flex items-center gap-1.5 text-xs font-medium text-[#0B2E1E]/55 hover:text-rose-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                حذف الملف
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* New Student Registration Form */}
                {showNewForm && (
                  <form
                    onSubmit={handleCreateSubmit}
                    className="space-y-4 rounded-2xl border border-[#E6E2D6] bg-[#FAF9F5] p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-base font-bold text-[#0B2E1E]">
                        إنشاء ملف طالب جديد
                      </h2>
                      {state.profiles.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setShowNewForm(false)}
                          className="min-h-[40px] inline-flex items-center text-xs font-semibold text-[#0B2E1E]/70 hover:text-[#0B2E1E] whitespace-nowrap shrink-0"
                        >
                          العودة للملفات المحفوظة
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B2E1E] mb-1.5">
                        اسم الطالب
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setError(null);
                        }}
                        placeholder="اكتب اسمك هنا (مثال: سارة أو عمر)"
                        className="min-h-[46px] w-full rounded-xl border border-[#D4CFC2] bg-white px-4 text-base sm:text-sm font-medium text-[#0B2E1E] focus:border-[#00843D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B2E1E] mb-1.5">
                        اختر شعارك المفضل
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {STUDENT_AVATARS.map((item) => {
                          const Icon = item.icon;
                          const active = avatarId === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setAvatarId(item.id)}
                              className={`flex flex-col items-center justify-center gap-1 rounded-xl border py-2.5 px-2 text-xs font-semibold transition-colors ${
                                active
                                  ? 'border-[#00843D] bg-[#EAF4EE] text-[#0B2E1E]'
                                  : 'border-[#E6E2D6] bg-white text-[#0B2E1E]/70 hover:border-[#00843D]'
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                              <span>{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {state.subjects.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-[#0B2E1E] mb-1">
                            المادة الدراسية
                          </label>
                          <select
                            value={selectedSubjectId}
                            onChange={(e) => {
                              const nextId = e.target.value;
                              setSelectedSubjectId(nextId);
                              const nextGrade = state.grades.find((g) => g.subjectId === nextId);
                              setSelectedGradeId(nextGrade?.id ?? '');
                            }}
                            className="min-h-[44px] w-full rounded-xl border border-[#D4CFC2] bg-white px-3 text-base sm:text-sm font-medium text-[#0B2E1E]"
                          >
                            {state.subjects.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#0B2E1E] mb-1">
                            الصف الدراسي
                          </label>
                          <select
                            value={selectedGradeId}
                            onChange={(e) => setSelectedGradeId(e.target.value)}
                            className="min-h-[44px] w-full rounded-xl border border-[#D4CFC2] bg-white px-3 text-base sm:text-sm font-medium text-[#0B2E1E]"
                          >
                            {gradesForSelectedSubject.map((g) => (
                              <option key={g.id} value={g.id}>
                                {g.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}

                    {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

                    <button
                      type="submit"
                      disabled={busy}
                      className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F0B443] px-6 py-3 font-display text-base font-extrabold text-[#0B2E1E] hover:bg-[#E0A12E] transition-colors"
                    >
                      <span>{busy ? 'جاري التجهيز...' : 'دخول إلى البوابة'}</span>
                      <ArrowLeft className="h-5 w-5" />
                    </button>
                  </form>
                )}
              </div>

              <label className="mt-5 flex items-center gap-2.5 text-xs font-medium text-[#0B2E1E]/70 cursor-pointer pt-4 border-t border-[#F0EDE3]">
                <input
                  type="checkbox"
                  checked={rememberChoice}
                  onChange={(e) => setRememberChoice(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#00843D]"
                />
                <span>تذكّر دخولي وتخطّي صفحة الترحيب تلقائياً في المرات القادمة</span>
              </label>
            </section>

            {/* Secondary Column: Companion Artwork & Teacher Portal */}
            <aside className="lg:col-span-5 rounded-3xl border border-[#E6E2D6] bg-[#064E29] text-[#FAF9F5] overflow-hidden flex flex-col justify-between">
              <div className="h-56 sm:h-64 w-full overflow-hidden bg-[#05381E]">
                {imgError ? (
                  <div className="h-full w-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#064E29] to-[#00843D] text-[#FAF9F5] p-6 text-center">
                    <BrandMark className="h-12 w-12" variant="dark" />
                    <span className="font-display text-sm font-bold">
                      مدارس المتخصصة الأهلية · المتخصصة .. للجودة عنوان
                    </span>
                  </div>
                ) : (
                  <img
                    src={resolvePublicAsset('/src/assets/images/digital_curriculum_hub_1796922582036.jpg')}
                    alt="منصة التعلم التفاعلي متعددة المواد في بوابة المتخصصة الذكية"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F5CA7A]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>مدارس المتخصصة الأهلية · المتخصصة .. للجودة عنوان</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-white">
                    دخول سريع للمعلم وإدارة المناهج
                  </h2>
                  <p className="text-sm leading-relaxed text-[#FAF9F5]/85">
                    أضف مواداً وصفوفاً جديدة، صمّم دروساً وأسئلة تفاعلية بـ 6 أنماط مختلفة، أو صدّر المناهج بصيغة JSON.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={onEnterAdmin}
                    className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F0B443] px-5 py-3 font-display text-sm font-extrabold text-[#0B2E1E] hover:bg-[#E0A12E] transition-colors"
                  >
                    {state.settings.adminPinEnabled && <Lock className="h-4 w-4" />}
                    <span>فتح لوحة المعلم</span>
                  </button>

                  <WhatsAppSupportLink
                    phone={state.settings.supportWhatsAppNumber}
                    message={buildTeacherLoginSupportMessage(state.settings.deviceId)}
                    label="دعم فني للمعلمين عبر واتساب"
                    variant="dark"
                    className="w-full rounded-2xl"
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#E6E2D6] bg-white/75 px-4 py-4">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center sm:justify-between gap-2 text-xs text-[#0B2E1E]/65 text-center">
          <p>
            جميع الحقوق محفوظة © 2026 مدارس المتخصصة الأهلية — بوابة المتخصصة الذكية للتعلم التفاعلي · «المتخصصة .. للجودة عنوان»
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PWAInstallButton variant="subtle" />
            <WhatsAppSupportLink
              phone={state.settings.supportWhatsAppNumber}
              message={buildProfileHelpMessage()}
              label="تحتاج مساعدة؟ تواصل عبر واتساب"
              variant="subtle"
            />
          </div>
        </div>
      </footer>

      {deleteTarget && (
        <ConfirmDialog
          open={!!deleteTarget}
          title="حذف ملف الطالب"
          message={`هل تريد حذف ملف "${deleteTarget.name}" وجميع نقاطه وتقدمه على هذا الجهاز؟`}
          onConfirm={async () => {
            await onDeleteProfile(deleteTarget.id);
            setDeleteTarget(null);
          }}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};
