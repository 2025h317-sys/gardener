import { useState } from 'react';
import { projects, planTemplate } from '@/data';
import { CheckIcon, ArrowRightIcon, SparkleMark } from '@/components/Icons';
import type { PageId } from '@/types';

type PlanProps = {
  projectId?: number;
  onNavigate: (p: PageId) => void;
  onApprove: (mileage: number) => void;
};

export function Plan({ projectId, onNavigate, onApprove }: PlanProps) {
  const project = projects.find((p) => p.id === projectId) ?? projects[0];
  const [values, setValues] = useState<Record<string, string>>({
    title: project.title,
    social: project.topic,
    disciplines: project.disciplines.join(' / '),
    question: '',
    method: '',
    outcome: '',
  });
  const [step, setStep] = useState<'edit' | 'review' | 'approved'>('edit');
  const [submitting, setSubmitting] = useState(false);

  const filled = Object.values(values).filter((v) => v.trim().length > 0).length;
  const total = Object.keys(values).length;
  const progress = Math.round((filled / total) * 100);

  const submit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setStep('review');
    }, 900);
  };

  const approve = () => {
    setStep('approved');
    onApprove(150);
  };

  if (step === 'approved') {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rise-in rounded-[28px] border border-teal-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal text-teal-ink">
            <CheckIcon className="h-8 w-8" />
          </div>
          <p className="mt-5 text-xs font-bold tracking-[0.2em] text-teal-700">APPROVED</p>
          <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900">탐구 계획서 승인 완료</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            ‘{values.title}’ 계획서가 담당 교사의 검토를 거쳐 최종 승인되었습니다. 학업 마일리지 150M가
            지급되었어요.
          </p>

          <div className="mt-6 rounded-2xl bg-teal-50 p-5 text-left">
            <p className="text-xs font-bold text-teal-800">지급된 보상</p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-teal-600" /> 학업 마일리지 +150M
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-teal-600" /> 학교장 명의 ‘우수 융합 싱크탱크 인증서’ 발급 대상
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-teal-600" /> 생기부 세특 기록 근거 생성
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => onNavigate('mileage')}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
            >
              마일리지함 가기 <ArrowRightIcon />
            </button>
            <button
              onClick={() => onNavigate('team')}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-teal-300"
            >
              내 팀으로
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-teal-700">PLAN</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900">융합 탐구 계획서</h1>
          <p className="mt-1 text-sm text-slate-500">
            세 시선이 한 계획서로 모입니다. 공동 작성 후 담당 교사에게 제출하세요.
          </p>
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600">
          작성률 {progress}%
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="rounded-[24px] border border-slate-200 bg-white p-6">
          {step === 'edit' ? (
            <>
              <div className="space-y-5">
                {planTemplate.map((field) => (
                  <div key={field.id}>
                    <label className="text-sm font-bold text-slate-700">{field.label}</label>
                    {field.id === 'method' || field.id === 'outcome' ? (
                      <textarea
                        value={values[field.id] ?? ''}
                        onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
                        placeholder={field.placeholder}
                        rows={3}
                        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-teal-300 focus:outline-none"
                      />
                    ) : (
                      <input
                        value={values[field.id] ?? ''}
                        onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
                        placeholder={field.placeholder}
                        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-teal-300 focus:outline-none"
                      />
                    )}
                  </div>
                ))}
              </div>
              <button
                onClick={submit}
                disabled={submitting || filled < 4}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3.5 text-sm font-black text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
              >
                {submitting ? '제출 중…' : '담당 교사에게 제출'}
              </button>
              {filled < 4 && (
                <p className="mt-2 text-center text-xs text-slate-400">
                  최소 4개 항목을 입력해야 제출할 수 있어요.
                </p>
              )}
            </>
          ) : (
            <div className="rise-in">
              <div className="flex items-center gap-2 rounded-xl bg-teal-50 px-4 py-3 text-sm font-bold text-teal-800">
                <SparkleMark className="h-5 w-5" /> 교사 검토 대기 중 · 데모에서는 즉시 승인할 수 있어요.
              </div>
              <div className="mt-5 space-y-4">
                {planTemplate.map((field) => (
                  <div key={field.id} className="rounded-xl border border-slate-100 p-4">
                    <p className="text-xs font-bold text-slate-400">{field.label}</p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {values[field.id] || <span className="text-slate-300">(미입력)</span>}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setStep('edit')}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-teal-300"
                >
                  수정
                </button>
                <button
                  onClick={approve}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-black text-white transition hover:bg-teal-700"
                >
                  <CheckIcon /> 교사 승인 처리
                </button>
              </div>
            </div>
          )}
        </section>

        <aside className="space-y-5">
          <section className="rounded-[24px] bg-deep-2 p-6 text-white">
            <p className="text-xs font-bold tracking-[0.16em] text-teal-200">CO-AUTHORS</p>
            <h2 className="mt-1 text-lg font-black">함께 작성 중</h2>
            <div className="mt-4 space-y-3">
              {[
                { n: '이경영', d: '경영·경제', c: 'bg-amber-soft text-[#5c3c16]', i: '경' },
                { n: '김민서', d: '환경공학', c: 'bg-[#c9eef4] text-[#165c6d]', i: '민' },
                { n: '윤지후', d: '시각디자인', c: 'bg-[#ffe0b9] text-[#81551f]', i: '윤' },
              ].map((m) => (
                <div key={m.n} className="flex items-center gap-3">
                  <div className={`grid h-10 w-10 place-items-center rounded-full ${m.c} text-sm font-black`}>
                    {m.i}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{m.n}</p>
                    <p className="text-[11px] text-slate-300">{m.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] border border-amber/40 bg-amber-50 p-6">
            <p className="text-xs font-bold tracking-[0.16em] text-amber-700">REWARD PREVIEW</p>
            <h2 className="mt-1 text-lg font-black text-[#5b3e14]">승인 시 예상 보상</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#7a5318]">
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-amber-600" /> 학업 마일리지 +150M
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-amber-600" /> 우수 융합 인증서 발급
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-amber-600" /> 세특 기록 근거 생성
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
