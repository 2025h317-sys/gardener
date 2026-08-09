export type PageId = 'onboarding' | 'home' | 'map' | 'team' | 'plan' | 'mileage' | 'detail';

export type Profile = {
  name: string;
  grade: string;
  mainDiscipline: string;
  topics: string[];
  initial: string;
};
