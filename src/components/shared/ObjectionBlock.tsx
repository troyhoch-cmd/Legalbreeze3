import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export interface Objection {
  q: string;
  a: string;
}

interface Props {
  title: string;
  objections: Objection[];
}

export default function ObjectionBlock({ title, objections }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
      <div className="container-max mx-auto">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
          <h2 className="text-heading-sm font-bold text-white mb-10">{title}</h2>
          <div className="space-y-2">
            {objections.map((obj, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-800 bg-slate-950/50 overflow-hidden hover:border-slate-700 transition-colors duration-200"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-slate-100 leading-snug">"{obj.q}"</span>
                  {open === i
                    ? <ChevronUp className="w-4 h-4 text-brand-500 shrink-0" strokeWidth={2} />
                    : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" strokeWidth={2} />
                  }
                </button>
                {open === i && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-slate-400 leading-relaxed">{obj.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
