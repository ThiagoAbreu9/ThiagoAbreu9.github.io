export type Lang = 'en' | 'pt';

/** Texto bilíngue [inglês, português]. Uma string simples vale para os dois idiomas. */
export type Text = string | readonly [en: string, pt: string];

export type TopicState = 'done' | 'now' | 'next';
export type VideoState = 'script' | 'rec' | 'plan';

export interface NowItem { label: Text; text: Text }
export interface RoadmapTopic { title: Text; state: TopicState }
export interface RoadmapModule { title: Text; topics: RoadmapTopic[] }
export interface RoadmapTrack { id: string; label: Text; modules: RoadmapModule[] }

export interface Project {
  name: Text;
  description: Text;
  stack: string[];
  year: string;
  url: string;
  featured?: boolean;
}

export interface Video { title: Text; state: VideoState }

export interface Experience {
  when: Text;
  role: Text;
  tag?: Text;
  where: Text;
  points: Text[];
}

export interface Certification { name: Text; detail: Text; issuer: Text; year?: string }

export interface StackGroup { title: Text; items: { name: Text; main?: boolean }[] }

export interface Link { label: string; url?: string }
