import { ReactNode } from 'react';

export interface CorePillarProps {
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
  delay: number;
}

export interface TipCardProps {
  question: string;
  answer: string;
  index: number;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
}
