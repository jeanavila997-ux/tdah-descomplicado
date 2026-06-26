export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    score: number;
    feedback: string;
  }[];
}

export interface BenefitItem {
  id: number;
  emoji: string;
  title: string;
  description: string;
  focusPoint: string;
}

export interface ChecklistItem {
  id: number;
  struggle: string;
  solution: string;
  tag: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
  tag: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface KitModule {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  points: string[];
  cognitiveBenefit: string;
}
