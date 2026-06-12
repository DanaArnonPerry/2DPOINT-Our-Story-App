import type { ElementType } from 'react';

export type TopicId = 'roots' | 'childhood' | 'aliyah' | 'wars' | 'family' | 'career' | 'hobbies' | 'dreams';

export interface Topic {
  id: TopicId;
  title: string;
  subtitle: string;
  prompt: string;
  icon: ElementType;
  status: 'empty' | 'partial' | 'filled';
}
