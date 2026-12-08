import type { ReactNode } from 'react';
import '../globals.css';
import { RootDocument } from '@/components/layout/RootDocument';

export default function GermanLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="de">{children}</RootDocument>;
}
