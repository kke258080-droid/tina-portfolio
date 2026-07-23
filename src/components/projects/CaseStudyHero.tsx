import React from 'react';

interface MetaItem {
  label: string;
  value: string;
  sub?: string;
}

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  meta: MetaItem[];
  children?: React.ReactNode;
}

export function CaseStudyHero({ eyebrow, title, meta, children }: Props) {
  return (
    <>
      <header className="cs-hero">
        <div className="cs-eyebrow reveal">{eyebrow}</div>
        <h1 className="reveal" style={{ '--reveal-delay': '.08s' } as React.CSSProperties}>
          {title}
        </h1>
      </header>
      {children}
      <div className="cs-meta">
        {meta.map((m, i) => (
          <div
            key={m.label}
            className="reveal"
            style={i > 0 ? { '--reveal-delay': `${i * 0.08}s` } as React.CSSProperties : undefined}
          >
            <div className="cs-label">{m.label}</div>
            <div className="cs-value">
              {m.value}{m.sub && <span className="sub">{m.sub}</span>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
