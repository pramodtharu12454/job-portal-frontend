export default function SignatureTemplate({ cv, variant }: { cv: any; variant: 'studio' | 'bold' | 'compact' | 'monochrome' }) {
  const p = cv.personalInfo || {};
  const accent = cv.color || '#087f5b';
  const isCompact = variant === 'compact';
  const isMonochrome = variant === 'monochrome';
  const title = variant === 'studio' ? 'Studio' : variant === 'bold' ? 'Bold' : isCompact ? 'Compact' : 'Monochrome';
  return <article className={`min-h-[700px] bg-white text-[11px] leading-[1.55] text-slate-800 ${isMonochrome ? 'font-serif' : ''}`}>
    <header className={`relative overflow-hidden px-9 py-8 ${variant === 'bold' ? 'text-white' : 'text-slate-900'}`} style={{ background: variant === 'bold' ? `linear-gradient(120deg, ${accent}, #102b25)` : variant === 'studio' ? '#f4f1e9' : variant === 'compact' ? '#f1f5f3' : '#fff', borderBottom: isMonochrome ? '2px solid #111827' : undefined }}>
      {variant === 'bold' && <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[28px] border-white/10"/>}
      <div className="relative flex items-center gap-4">{p.photo && <img src={p.photo} alt="" className="h-16 w-16 rounded-2xl object-cover"/>}<div><p className={`text-[9px] font-bold uppercase tracking-[.2em] ${variant === 'bold' ? 'text-white/70' : 'text-slate-500'}`}>{title} résumé</p><h1 className="mt-1 text-[28px] font-bold tracking-tight">{p.firstName} {p.lastName}</h1><p className={`text-sm ${variant === 'bold' ? 'text-white/80' : 'text-slate-600'}`}>{p.title}</p></div></div>
      <div className={`relative mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[10px] ${variant === 'bold' ? 'text-white/75' : 'text-slate-500'}`}>{[p.email, p.phone, p.address].filter(Boolean).map((item: string) => <span key={item}>{item}</span>)}</div>
    </header>
    <div className={`grid gap-7 px-9 py-7 ${isCompact ? 'grid-cols-[.8fr_1.5fr]' : 'grid-cols-[1.5fr_.8fr]'}`}>
      <main className={isCompact ? 'order-2 space-y-6' : 'space-y-6'}>
        {p.summary && <section><h2 className="mb-2 text-[10px] font-bold uppercase tracking-[.16em]" style={{ color: isMonochrome ? '#111827' : accent }}>Profile</h2><p className="text-slate-600">{p.summary}</p></section>}
        {cv.experience?.length > 0 && <section><h2 className="mb-3 border-b border-slate-200 pb-2 text-[10px] font-bold uppercase tracking-[.16em]" style={{ color: isMonochrome ? '#111827' : accent }}>Experience</h2><div className="space-y-4">{cv.experience.map((item: any, i: number) => <div key={i}><div className="flex justify-between gap-3"><strong>{item.position}</strong><span className="text-[10px] text-slate-500">{item.startDate} — {item.current ? 'Present' : item.endDate}</span></div><p className="font-medium" style={{ color: isMonochrome ? '#475569' : accent }}>{item.company}{item.location ? ` · ${item.location}` : ''}</p>{item.description && <p className="mt-1 text-slate-600">{item.description}</p>}</div>)}</div></section>}
        {cv.education?.length > 0 && <section><h2 className="mb-3 border-b border-slate-200 pb-2 text-[10px] font-bold uppercase tracking-[.16em]" style={{ color: isMonochrome ? '#111827' : accent }}>Education</h2>{cv.education.map((item: any, i: number) => <div key={i} className="mb-3"><strong>{item.degree}{item.field ? `, ${item.field}` : ''}</strong><p className="text-slate-500">{item.institution} · {item.startDate} — {item.endDate}</p></div>)}</section>}
      </main>
      <aside className={`${isCompact ? 'order-1' : ''} space-y-6 ${variant === 'studio' ? 'border-l border-slate-200 pl-5' : ''} ${variant === 'bold' ? 'rounded-2xl bg-slate-50 p-5' : ''}`}>
        {cv.skills?.length > 0 && <section><h2 className="mb-3 text-[10px] font-bold uppercase tracking-[.16em]" style={{ color: isMonochrome ? '#111827' : accent }}>Skills</h2><div className="flex flex-wrap gap-2">{cv.skills.map((item: any, i: number) => <span key={i} className={`rounded-lg px-2.5 py-1.5 text-[10px] ${isMonochrome ? 'border border-slate-300' : 'bg-slate-100'}`}>{item.name}</span>)}</div></section>}
        {cv.languages?.length > 0 && <section><h2 className="mb-2 text-[10px] font-bold uppercase tracking-[.16em]" style={{ color: isMonochrome ? '#111827' : accent }}>Languages</h2>{cv.languages.map((item: any, i: number) => <p key={i} className="mb-1 flex justify-between"><span>{item.name}</span><span className="text-slate-500">{item.proficiency}</span></p>)}</section>}
        {cv.certifications?.length > 0 && <section><h2 className="mb-2 text-[10px] font-bold uppercase tracking-[.16em]" style={{ color: isMonochrome ? '#111827' : accent }}>Certifications</h2>{cv.certifications.map((item: any, i: number) => <p key={i} className="mb-2 font-medium">{item.name}<span className="block text-slate-500">{item.issuer}</span></p>)}</section>}
      </aside>
    </div>
  </article>;
}
