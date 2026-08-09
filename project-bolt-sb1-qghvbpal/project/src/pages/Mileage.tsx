import { useState } from 'react';
import { coupons } from '@/data';
import { CheckIcon, SparkleMark, CloseIcon } from '@/components/Icons';
import type { PageId } from '@/types';

type MileageProps = {
  mileage: number;
  onSpend: (cost: number) => void;
  onNavigate: (p: PageId) => void;
};

export function Mileage({ mileage, onSpend, onNavigate }: MileageProps) {
  const [modal, setModal] = useState<(typeof coupons)[number] | null>(null);

  const history = [
    { id: 1, label: '융합 탐구 계획서 승인', amount: 150, time: '오늘', positive: true },
    { id: 2, label: '이종 학문 프로젝트 탐색 보너스', amount: 30, time: '어제', positive: true },
    { id: 3, label: '매점 2,000원 쿠폰 교환', amount: 200, time: '3일 전', positive: false },
    { id: 4, label: '첫 융합 팀 결성', amount: 100, time: '지난주', positive: true },
  ];

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold tracking-[0.16em] text-teal-700">REWARD</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900">학업 마일리지</h1>
        <p className="mt-1 text-sm text-slate-500">
          융합 탐구 활동으로 모은 마일리지를 교내 리워드로 환전하세요.
        </p>
      </div>

      <section className="rise-in relative overflow-hidden rounded-[28px] bg-deep-2 px-6 py-8 text-white sm:px-9">
        <div
          className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-teal-200/15"
          style={{ animation: 'orbit 28s linear infinite' }}
        />
        <div className="relative">
          <p className="text-xs font-bold tracking-[0.2em] text-teal-soft">MY MILEAGE</p>
          <p className="mt-3 text-5xl font-black tracking-tight">{mileage}M</p>
          <p className="mt-2 text-sm text-slate-300">누적 융합 탐구 보상</p>
          <div className="mt-5 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full bg-white/10 px-3 py-1.5 font-bold text-teal-soft">
              이번 달 획득 +280M
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1.5 font-bold text-amber">
              다음 인증서까지 500M
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-black">리워드 교환</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {coupons.map((c) => {
            const affordable = mileage >= c.cost;
            return (
              <article
                key={c.id}
                className={`rise-in rounded-2xl border bg-gradient-to-br ${c.tone} p-5 shadow-sm`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/70 text-amber-700">
                    <SparkleMark className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-black text-slate-700">
                    {c.cost}M
                  </span>
                </div>
                <h3 className="mt-4 text-base font-black leading-6 text-slate-800">{c.label}</h3>
                <button
                  onClick={() => affordable && setModal(c)}
                  disabled={!affordable}
                  className="mt-4 w-full rounded-xl bg-white/80 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {affordable ? '교환하기' : '마일리지 부족'}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-black">마일리지 내역</h2>
        <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
          {history.map((h) => (
            <div key={h.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-bold text-slate-800">{h.label}</p>
                <p className="mt-0.5 text-xs text-slate-400">{h.time}</p>
              </div>
              <span
                className={`text-sm font-black ${h.positive ? 'text-teal-700' : 'text-amber-700'}`}
              >
                {h.positive ? '+' : '−'}
                {h.amount}M
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[24px] border border-teal-200 bg-[#e8fbf7] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-teal-800">CERTIFICATE</p>
            <h2 className="mt-1 text-lg font-black text-[#143c4b]">우수 융합 싱크탱크 인증서</h2>
            <p className="mt-1 text-sm text-[#316070]">
              학교장 명의 인증서로, 생기부 세특 기록의 합법적 근거가 됩니다.
            </p>
          </div>
          <button
            onClick={() => onNavigate('plan')}
            className="rounded-xl bg-[#153b4b] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0f2d3b]"
          >
            인증서 발급 요청
          </button>
        </div>
      </section>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="rise-in w-full max-w-sm rounded-[28px] bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal text-teal-ink">
              <CheckIcon className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-lg font-black text-slate-900">교환 완료</h3>
            <p className="mt-2 text-sm text-slate-500">
              ‘{modal.label}’이(가) 발급되었어요. {modal.cost}M이 차감됩니다.
            </p>
            <div className="mt-5 rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-bold text-slate-400">바코드</p>
              <div className="mt-2 flex h-12 items-center justify-center gap-0.5 overflow-hidden">
                {Array.from({ length: 28 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-full bg-slate-900"
                    style={{ width: `${(i % 4) + 2}px`, opacity: i % 3 === 0 ? 1 : 0.6 }}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-xs text-slate-500">
                TT-{modal.id}-{Date.now().toString().slice(-6)}
              </p>
            </div>
            <button
              onClick={() => {
                onSpend(modal.cost);
                setModal(null);
              }}
              className="mt-5 w-full rounded-xl bg-teal-600 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
            >
              확인
            </button>
            <button
              onClick={() => setModal(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
              aria-label="닫기"
            >
              <CloseIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
