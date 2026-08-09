import { useState } from 'react';
import { projects, recommendedMembers } from '@/data';
import { SparkleMark, ArrowRightIcon } from '@/components/Icons';
import type { PageId, Profile } from '@/types';

type HomeProps = {
  profile: Profile;
  onNavigate: (p: PageId, projectId?: number) => void;
  requestedIds: number[];
  onRequest: (projectId: number) => void;
};

export function Home({ profile, onNavigate, requestedIds, onRequest }: HomeProps) {
  const [notice, setNotice] = useState(
    `AI공학 팀이 올린 ‘알고리즘은 공정한가’와 85%의 융합 시너지가 예상돼요.`
  );

  return (
    <div className="space-y-7">
      <section className="rise-in relative overflow-hidden rounded-[28px] bg-deep-2 px-6 py-7 text-white shadow-[0_20px_60px_rgba(20,65,78,.22)] sm:px-9 sm:py-9">
        <div
          className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-teal-200/15"
          style={{ animation: 'orbit 30s linear infinite' }}
        />
        <div
          className="pointer-events-none absolute -right-2 top-16 h-40 w-40 rounded-full border border-cyan-200/10"
          style={{ animation: 'orbit 22s linear infinite reverse' }}
        />
        <div className="relative max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-teal-soft">70:30 SERENDIPITY MODEL</p>
          <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            익숙함 안에서, 예상 밖의
            <br className="hidden sm:block" /> 연결을 발견하세요.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200">
            {profile.mainDiscipline}라는 안전한 출발점 위에, 당신의 탐구를 확장할 30%의 낯선 관점을 더했습니다.
          </p>
        </div>
        <div className="relative mt-7 flex max-w-xl items-center gap-3">
          <div className="h-3 flex-[7] overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-teal" />
          </div>
          <div className="h-3 flex-[3] overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-amber" />
          </div>
          <div className="ml-2 flex items-center gap-3 text-xs font-bold">
            <span className="text-teal">70% 익숙한 진로</span>
            <span className="text-amber">30% 새로운 시선</span>
          </div>
        </div>
      </section>

      <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_330px]">
        <div className="min-w-0 space-y-7">
          <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4 p-6 pb-4">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-teal-700">EXPLORE</p>
                <h2 className="mt-1 text-xl font-black tracking-tight text-slate-900">
                  학술 은하수 지도
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  관심 주제 주변의 이종 학문 연결을 탐색하세요.
                </p>
              </div>
              <button
                onClick={() => onNavigate('map')}
                className="rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-bold text-teal-800 transition hover:bg-teal-100"
              >
                지도 전체 보기
              </button>
            </div>
            <div className="galaxy-grid relative mx-4 mb-4 h-[310px] overflow-hidden rounded-2xl sm:h-[360px]">
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 800 420"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M115 238 C265 78 342 160 433 208 S600 72 690 145"
                  fill="none"
                  stroke="rgba(94,234,212,.42)"
                  strokeWidth="2"
                  strokeDasharray="7 8"
                />
                <path
                  d="M115 238 C288 342 462 293 614 305"
                  fill="none"
                  stroke="rgba(147,197,253,.35)"
                  strokeWidth="1.5"
                />
                <path
                  d="M433 208 C526 220 575 262 614 305"
                  fill="none"
                  stroke="rgba(244,194,107,.35)"
                  strokeWidth="1.5"
                />
              </svg>
              {[
                {
                  x: '14%',
                  y: '55%',
                  name: '경영',
                  size: 'h-14 w-14',
                  color: 'bg-teal text-teal-ink',
                },
                {
                  x: '50%',
                  y: '45%',
                  name: 'AI공학',
                  size: 'h-16 w-16',
                  color: 'bg-sky text-[#173f78]',
                },
                {
                  x: '75%',
                  y: '25%',
                  name: '시각\n디자인',
                  size: 'h-14 w-14',
                  color: 'bg-amber text-[#5b3e14]',
                },
                {
                  x: '73%',
                  y: '72%',
                  name: '환경\n공학',
                  size: 'h-14 w-14',
                  color: 'bg-mint text-[#155531]',
                },
              ].map((node) => (
                <button
                  key={node.name}
                  onClick={() => {
                    onNavigate('map');
                  }}
                  style={{ left: node.x, top: node.y }}
                  className={`star-pulse absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ${node.size} ${node.color} border-4 border-white/25 text-center text-[10px] font-black leading-3 shadow-[0_0_0_8px_rgba(255,255,255,.06)] transition hover:scale-110`}
                >
                  {node.name.split('\n').map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                </button>
              ))}
              <div className="absolute bottom-4 left-4 rounded-xl border border-white/15 bg-slate-950/35 px-3 py-2 text-xs text-slate-100 backdrop-blur">
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-teal" />
                연결 가능성 높은 분야
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-teal-700">FOR YOU</p>
                <h2 className="mt-1 text-xl font-black tracking-tight">지금, 연결해 볼 프로젝트</h2>
              </div>
              <button
                onClick={() => onNavigate('map')}
                className="text-sm font-bold text-teal-700 hover:text-teal-900"
              >
                모두 보기
              </button>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {projects.map((project, index) => (
                <article
                  key={project.id}
                  className="rise-in rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                      {project.topic}
                    </span>
                    <span className="text-sm font-black text-teal-700">{project.synergy}%</span>
                  </div>
                  <h3 className="mt-4 text-base font-black leading-6 text-slate-900">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-500">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.disciplines.map((d) => (
                      <span
                        key={d}
                        className="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-500"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => onNavigate('detail', project.id)}
                    className="mt-5 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                  >
                    자세히 보기
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-[24px] border border-teal-200 bg-[#e8fbf7] p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-[0.16em] text-teal-800">오늘의 넛지</p>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-teal text-[#154252]">
                <SparkleMark className="h-5 w-5" />
              </span>
            </div>
            <h2 className="mt-4 text-xl font-black leading-7 text-[#143c4b]">
              낯선 관점이
              <br />
              탐구의 답을 바꿀 수 있어요.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#316070]">{notice}</p>
            <button
              onClick={() => onNavigate('detail', 2)}
              className="mt-5 w-full rounded-xl bg-[#153b4b] py-3 text-sm font-bold text-white transition hover:bg-[#0f2d3b]"
            >
              융합 시너지 확인하기
            </button>
          </section>

          <section className="rounded-[24px] border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-slate-500">MATCHING</p>
                <h2 className="mt-1 text-lg font-black">추천 팀원</h2>
              </div>
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-black text-amber-700">
                30% 새로움
              </span>
            </div>
            <div className="mt-5 space-y-4">
              {recommendedMembers.map((m) => (
                <div key={m.id} className="flex items-center gap-3">
                  <div
                    className={`grid h-11 w-11 place-items-center rounded-full ${m.color} text-sm font-black ${m.textColor}`}
                  >
                    {m.initial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-800">
                      {m.name} <span className="ml-1 text-xs font-medium text-slate-400">{m.discipline} 희망</span>
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-500">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => onRequest(2)}
              className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition ${
                requestedIds.includes(2)
                  ? 'bg-slate-100 text-slate-500'
                  : 'bg-teal-600 text-white hover:bg-teal-700'
              }`}
            >
              {requestedIds.includes(2) ? (
                '신청 완료 · 수락 대기'
              ) : (
                <>
                  융합 팀원 신청 <ArrowRightIcon />
                </>
              )}
            </button>
          </section>

          <section className="rounded-[24px] bg-deep-2 p-6 text-white">
            <p className="text-xs font-bold tracking-[0.16em] text-teal-200">MY PROFILE</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-amber-soft text-sm font-black text-[#5c3c16]">
                {profile.initial}
              </div>
              <div>
                <h2 className="font-black">
                  {profile.name} · {profile.grade}
                </h2>
                <p className="mt-1 text-xs text-slate-300">{profile.mainDiscipline} 진로 탐색 중</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {[profile.mainDiscipline, ...profile.topics].map((d, i) => (
                <span
                  key={d}
                  className={`rounded-md px-2 py-1 text-[11px] font-bold ${
                    i === 0 ? 'bg-teal-300 text-[#143f4d]' : 'bg-white/10 text-slate-200'
                  }`}
                >
                  {d}
                </span>
              ))}
            </div>
            <button
              onClick={() => setNotice('프로필 편집은 데모 화면에서 제공되지 않아요.')}
              className="mt-5 text-xs font-bold text-teal-200 underline underline-offset-4 hover:text-white"
            >
              탐색 설정 편집
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}
