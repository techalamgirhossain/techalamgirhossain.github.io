'use client';

import { Printer } from 'lucide-react';

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-ghost">
      <Printer aria-hidden="true" size={16} />
      {label}
    </button>
  );
}
