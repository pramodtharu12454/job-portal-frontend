export default function MinimalTemplate({ cv }: { cv: any }) {
  const p = cv.personalInfo || {};
  const sections = [
    ['Experience', cv.experience, (item: any) => <><div className="flex justify-between gap-4"><strong>{item.position}</strong><span className="text-slate-500">{item.startDate} — {item.current ? 'Present' : item.endDate}</span></div><p className="text-slate-600">{item.company}{item.location ? ` · ${item.location}` : ''}</p>{item.description && <p className="mt-1 text-slate-600">{item.description}</p>}</>],
    ['Education', cv.education, (item: any) => <><div className="flex justify-between gap-4"><strong>{item.degree}{item.field ? `, ${item.field}` : ''}</strong><span className="text-slate-500">{item.startDate} — {item.endDate}</span></div><p className="text-slate-600">{item.institution}{item.grade ? ` · ${item.grade}` : ''}</p></>],
  ];
  return <article className="min-h-[700px] bg-white px-12 py-12 text-[11px] leading-[1.65] text-slate-800" style={{ fontFamily: 'Arial, sans-serif' }}>
    <header className="border-b border-slate-300 pb-6"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">Curriculum vitae</p><h1 className="mt-2 text-[30px] font-bold tracking-tight text-slate-950">{p.firstName} {p.lastName}</h1><p className="mt-1 text-sm text-slate-600">{p.title}</p><p className="mt-3 text-[10px] text-slate-500">{[p.email, p.phone, p.address].filter(Boolean).join('  ·  ')}</p></header>
    {p.summary && <section className="border-b border-slate-200 py-5"><h2 className="mb-2 text-[10px] font-bold uppercase tracking-[.15em] text-slate-500">Profile</h2><p>{p.summary}</p></section>}
    {sections.map(([title, items, render]: any) => items?.length > 0 && <section key={title} className="border-b border-slate-200 py-5"><h2 className="mb-3 text-[10px] font-bold uppercase tracking-[.15em] text-slate-500">{title}</h2><div className="space-y-4">{items.map((item: any, i: number) => <div key={i}>{render(item)}</div>)}</div></section>)}
    {cv.skills?.length > 0 && <section className="border-b border-slate-200 py-5"><h2 className="mb-3 text-[10px] font-bold uppercase tracking-[.15em] text-slate-500">Core skills</h2><p>{cv.skills.map((s: any) => s.name).filter(Boolean).join('  ·  ')}</p></section>}
    {cv.languages?.length > 0 && <section className="py-5"><h2 className="mb-3 text-[10px] font-bold uppercase tracking-[.15em] text-slate-500">Languages</h2><p>{cv.languages.map((l: any) => `${l.name}${l.proficiency ? ` (${l.proficiency})` : ''}`).join('  ·  ')}</p></section>}
  </article>;
}
