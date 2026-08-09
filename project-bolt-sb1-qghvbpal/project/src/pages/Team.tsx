import { projects, recommendedMembers } from '@/data';
import { SparkleMark, ArrowRightIcon, CheckIcon } from '@/components/Icons';
import type { PageId } from '@/types';

type TeamProps = {
  requestedIds: number[];
  acceptedIds: number[];
  onNavigate: (p: PageId, projectId?: number) => void;
  onAccept: (id: number) => void;
};

export function Team({ requestedIds, acceptedIds, onNavigate, onAccept }: TeamProps) {
  const myProjects = projects.filter((p) => requestedIds.includes(p.id) || p.id === 1);
  const pending = myProjects.filter((p) => !acceptedIds.includes(p.id));
  const active = myProjects.filter((p) => acceptedIds.includes(p.id));

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold tracking-[0.16em] text-teal-700">MY TEAM</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900">내 융합 팀</h1>
        <p className="mt-1 text-sm text-slate-500">
          신청한 팀과 결성된 팀 현황을 한눈에 관리하세요.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { label: '신청 대기', value: pending.length, tone: 'bg-amber-50 text-amber-700' },
          { label: '결성된 팀', value: active.length, tone: 'bg-teal-50 text-teal-800' },
          { label: '누적 융합 시너지', value: myProjects.reduce((s, p) => s + p.synergy, 0) + '%', tone: 'bg-sky-50 text-sky-700' },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-2xl p-5 ${stat.tone}`}>
            <p className="text-xs font-bold tracking-[0.16em] opacity-80">{stat.label}</p>
            <p className="mt-2 text-2xl font-black">{stat.value}</p>
          </div>
        ))}
      </section>

      {pending.length > 0 && (
        <section>
          <h2 className="text-lg font-black">수락 대기 중</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {pending.map((p) => (
              <article
                key={p.id}
                className="rise-in rounded-2xl border border-amber/40 bg-amber-50/50 p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-amber-700">
                    {p.topic}
                  </span>
                  <span className="text-sm font-black text-teal-700">{p.synergy}%</span>
                </div>
                <h3 className="mt-3 text-base font-black leading-6 text-slate-900">{p.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.disciplines.map((d) => (
                    <span key={d} className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-600">
                      {d}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-amber" />
                  상대 팀의 수락을 기다리는 중
                </div>
                <button
                  onClick={() => onAccept(p.id)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-2.5 text-xs font-bold text-white transition hover:bg-teal-700"
                >
                  <CheckIcon className="h-3.5 w-3.5" /> 데모: 상대 수락 처리
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="flex items-end justify-between">
          <h2 className="text-lg font-black">결성된 융합 팀</h2>
          {active.length === 0 && (
            <span className="text-xs text-slate-400">아직 결성된 팀이 없어요</span>
          )}
        </div>
        {active.length > 0 ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {active.map((p) => (
              <article key={p.id} className="rise-in rounded-2xl border border-teal-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-teal-800">
                    {p.topic}
                  </span>
                  <span className="text-sm font-black text-teal-700">{p.synergy}%</span>
                </div>
                <h3 className="mt-3 text-base font-black leading-6 text-slate-900">{p.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.disciplines.map((d) => (
                    <span key={d} className="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-600">
                      {d}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  {recommendedMembers.map((m) => (
                    <div
                      key={m.id}
                      className={`grid h-9 w-9 place-items-center rounded-full ${m.color} text-xs font-black ${m.textColor}`}
                      title={m.name}
                    >
                      {m.initial}
                    </div>
                  ))}
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-amber-soft text-xs font-black text-[#5c3c16]">
                    경
                  </div>
                  <span className="ml-1 text-xs font-bold text-slate-500">3명 · 팀 결성 완료</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => onNavigate('plan', p.id)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2.5 text-xs font-bold text-white transition hover:bg-teal-700"
                  >
                    계획서 작성 <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onNavigate('detail', p.id)}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-teal-300 hover:text-teal-800"
                  >
                    채팅방
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-teal-50 text-teal-600">
              <SparkleMark className="h-6 w-6" />
            </div>
            <p className="mt-4 text-sm font-bold text-slate-700">아직 결성된 팀이 없어요</p>
            <p className="mt-1 text-xs text-slate-500">
              은하수 지도에서 낯선 학문의 팀원에게 융합 신청을 보내 보세요.
            </p>
            <button
              onClick={() => onNavigate('map')}
              className="mt-4 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-teal-700"
            >
              은하수 지도 가기
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
