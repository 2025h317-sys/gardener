import { useState } from 'react';
import { NavShell } from '@/components/NavShell';
import { Onboarding } from '@/pages/Onboarding';
import { Home } from '@/pages/Home';
import { GalaxyMap } from '@/pages/GalaxyMap';
import { ProjectDetail } from '@/pages/ProjectDetail';
import { Team } from '@/pages/Team';
import { Plan } from '@/pages/Plan';
import { Mileage } from '@/pages/Mileage';
import type { PageId, Profile } from '@/types';

export default function App() {
  const [page, setPage] = useState<PageId>('onboarding');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [activeProject, setActiveProject] = useState<number>(1);
  const [requestedIds, setRequestedIds] = useState<number[]>([]);
  const [acceptedIds, setAcceptedIds] = useState<number[]>([]);
  const [mileage, setMileage] = useState(120);

  const navigate = (p: PageId, projectId?: number) => {
    if (projectId !== undefined) setActiveProject(projectId);
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOnboarding = (p: Profile) => {
    setProfile(p);
    setPage('home');
  };

  const handleRequest = (id: number) => {
    setRequestedIds((cur) => (cur.includes(id) ? cur : [...cur, id]));
  };

  const handleAccept = (id: number) => {
    setAcceptedIds((cur) => (cur.includes(id) ? cur : [...cur, id]));
    setRequestedIds((cur) => (cur.includes(id) ? cur : [...cur, id]));
    setMileage((m) => m + 100);
  };

  const handleApprove = (reward: number) => {
    setMileage((m) => m + reward);
  };

  const handleSpend = (cost: number) => {
    setMileage((m) => Math.max(0, m - cost));
  };

  if (page === 'onboarding' || !profile) {
    return <Onboarding onComplete={handleOnboarding} />;
  }

  return (
    <NavShell
      active={page}
      onNavigate={navigate}
      profileInitial={profile.initial}
      profileName={profile.name}
      mileage={mileage}
    >
      {page === 'home' && (
        <Home
          profile={profile}
          onNavigate={navigate}
          requestedIds={requestedIds}
          onRequest={handleRequest}
        />
      )}
      {page === 'map' && <GalaxyMap onNavigate={navigate} />}
      {page === 'detail' && (
        <ProjectDetail
          projectId={activeProject}
          onNavigate={navigate}
          requestedIds={requestedIds}
          onRequest={handleRequest}
        />
      )}
      {page === 'team' && (
        <Team
          requestedIds={requestedIds}
          acceptedIds={acceptedIds}
          onNavigate={navigate}
          onAccept={handleAccept}
        />
      )}
      {page === 'plan' && (
        <Plan projectId={activeProject} onNavigate={navigate} onApprove={handleApprove} />
      )}
      {page === 'mileage' && (
        <Mileage mileage={mileage} onSpend={handleSpend} onNavigate={navigate} />
      )}
    </NavShell>
  );
}
