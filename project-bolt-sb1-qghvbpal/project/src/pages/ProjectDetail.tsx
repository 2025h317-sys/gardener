import { useState } from 'react';
import { projects, recommendedMembers, chatSeed } from '@/data';
import { ArrowRightIcon, CheckIcon, SparkleMark, CloseIcon } from '@/components/Icons';
import type { PageId } from '@/types';

type ProjectDetailProps = {
  projectId: number;
  onNavigate: (p: PageId, projectId?: number) => void;
  requestedIds: number[];
  onRequest: (id: number) => void;
};

export function ProjectDetail({ projectId, onNavigate, requestedIds, onRequest }: ProjectDetailProps) {
  const project = projects.find((p) => p.id === projectId) ?? projects[0];
  const [accepted, setAccepted] = useState(false);
  const [chat, setChat] = useState(chatSeed);
  const [input, setInput] = useState('');

  const requested = requestedIds.includes(project.id);

  const handleRequest = () => {
    onRequest(project.id);
  };

  const handleAccept = () => {
    setAccepted(true);
    setChat((c) => [
      ...c,
      {
        id: c.length + 1,
        sender: '나',
        text: '팀원 신청을 수락했어요! 전용 채팅방이 열렸습니다. 탐구 계획서를 함께 작성해 볼까요?',
        time: '방금',
        mine: true,
      },
    ]);
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    setChat((c) => [
      ...c,
      { id: c.length + 1, sender: '나', text: input, time: '방금', mine: true },
    ]);
    setInput('');
    setTimeout(() => {
      setChat((c) => [
        ...c,
        {
          id: c.length + 1,
          sender: '박도연',
          text: '좋은 방향이에요! 이 흐름으로 탐구 계획서 초안을 잡아볼게요.',
          time: '방금',
        },
      ]);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <button
        onClick={() => onNavigate('map')}
        className="text-sm font-bold text-teal-700 hover:text-teal-900"
      >
        ← 은하수 지도로
      </button>

      <section className="rise-in relative overflow-hidden rounded-[28px] bg-deep-2 px-6 py-7 text-white sm:px-9 sm:py-9">
        <div
          className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-teal-200/15"
          style={{ animation: 'orbit 26s linear infinite' }}
        />
        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-teal-soft">
                {project.topic}
              </span>
              <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">{project.title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">{project.description}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center">
              <p className="text-[10px] font-bold tracking-[0.16em] text-teal-soft">SYNERGY</p>
              <p className="mt-1 text-3xl font-black text-teal">{project.synergy}%</p>
              <p className="mt-1 text-[11px] text-slate-300">융합 시너지 예측</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.disciplines.map((d, i) => (
              <span
                key={d}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  i === 0 ? 'bg-teal text-teal-ink' : 'bg-white/10 text-slate-200'
                }`}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <section className="rounded-[24px] border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-black">융합 시너지 분석</h2>
            <p className="mt-1 text-sm text-slate-500">
              세 학문이 이 주제에서 만날 때 예상되는 탐구 확장 포인트입니다.
            </p>
            <div className="mt-5 space-y-4">
              {[
                { disc: '경영·경제', point: '탄소배출권의 시장 가격 모델 설계', pct: 70, color: 'bg-teal' },
                { disc: '환경공학', point: '대체 신소재·탄소중립 데이터 제공', pct: 88, color: 'bg-mint' },
                { disc: '시각디자인', point: '행동 변화를 유도하는 캠페인 시안', pct: 30, color: 'bg-amber' },
              ].map((row) => (
                <div key={row.disc}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-slate-700">{row.disc}</span>
                    <span className="font-black text-slate-900">{row.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.pct}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{row.point}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl border border-amber/30 bg-amber-50 p-4">
              <p className="text-xs font-bold text-[#7a5318]">
                30% 새로움 포인트 · 시각디자인 관점이 경영 중심 탐구를 설득형 캠페인으로 확장합니다.
              </p>
            </div>
          </section>

          {accepted && (
            <section className="rise-in rounded-[24px] border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-teal-700">TEAM CHAT</p>
                  <h2 className="mt-1 text-lg font-black">융합 팀 채팅방</h2>
                </div>
                <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800">
                  3명 참여 중
                </span>
              </div>
              <div className="mt-5 h-64 space-y-3 overflow-y-auto rounded-2xl bg-slate-50 p-4">
                {chat.map((m) => (
                  <div key={m.id} className={`flex ${m.mine ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${
                        m.mine ? 'bg-teal-600 text-white' : 'bg-white text-slate-800 shadow-sm'
                      }`}
                    >
                      {!m.mine && <p className="mb-0.5 text-[11px] font-bold text-teal-700">{m.sender}</p>}
                      <p className="leading-5">{m.text}</p>
                      <p className={`mt-1 text-[10px] ${m.mine ? 'text-teal-100' : 'text-slate-400'}`}>{m.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="메시지를 입력하세요"
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-teal-300 focus:outline-none"
                />
                <button
                  onClick={sendMessage}
                  className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-700"
                >
                  전송
                </button>
              </div>
              <button
                onClick={() => onNavigate('plan', project.id)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-deep-2 py-3 text-sm font-bold text-white transition hover:bg-deep"
              >
                탐구 계획서 함께 작성하기 <ArrowRightIcon />
              </button>
            </section>
          )}
        </div>

        <aside className="space-y-5">
          <section className="rounded-[24px] border border-teal-200 bg-[#e8fbf7] p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-[0.16em] text-teal-800">NAVIGATION NUDGE</p>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-teal text-[#154252]">
                <SparkleMark className="h-5 w-5" />
              </span>
            </div>
            <h2 className="mt-4 text-lg font-black leading-7 text-[#143c4b]">
              이 주제는 지금 AI공학 팀이 올린 프로젝트와 85%의 융합 시너지가 날 수 있습니다.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#316070]">
              경영 관점만으로는 보기 어려운 ‘설득’의 영역을 디자인이 열어줄 수 있어요.
            </p>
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
                      {m.name}{' '}
                      <span className="ml-1 text-xs font-medium text-slate-400">{m.discipline} 희망</span>
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-500">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            {!accepted ? (
              requested ? (
                <button
                  onClick={handleAccept}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
                >
                  <CheckIcon /> 상대방 수락 · 채팅방 열기
                </button>
              ) : (
                <button
                  onClick={handleRequest}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
                >
                  융합 팀원 신청 <ArrowRightIcon />
                </button>
              )
            ) : (
              <div className="mt-5 rounded-xl bg-slate-100 py-3 text-center text-sm font-bold text-slate-500">
                팀 결성 완료 · 채팅방 활성화
              </div>
            )}
            <p className="mt-3 text-center text-[11px] text-slate-400">
              데모에서는 ‘수락’을 누르면 바로 채팅방이 열립니다.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
