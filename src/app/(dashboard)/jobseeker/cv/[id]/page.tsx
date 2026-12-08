'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { cvAPI, uploadAPI } from '@/lib/api';
import { FiSave, FiArrowLeft, FiPlus, FiTrash2, FiDownload, FiPrinter, FiCamera } from 'react-icons/fi';
import ModernTemplate from '@/components/cv-templates/ModernTemplate';
import ClassicTemplate from '@/components/cv-templates/ClassicTemplate';
import EuropeanTemplate from '@/components/cv-templates/EuropeanTemplate';
import MinimalTemplate from '@/components/cv-templates/MinimalTemplate';
import ExecutiveTemplate from '@/components/cv-templates/ExecutiveTemplate';
import CreativeTemplate from '@/components/cv-templates/CreativeTemplate';
import StudioTemplate from '@/components/cv-templates/StudioTemplate';
import BoldTemplate from '@/components/cv-templates/BoldTemplate';
import CompactTemplate from '@/components/cv-templates/CompactTemplate';
import MonochromeTemplate from '@/components/cv-templates/MonochromeTemplate';
import html2pdf from 'html2pdf.js';

const templates = [
  { value: 'modern', label: 'Modern', desc: 'Clean & contemporary', comp: ModernTemplate },
  { value: 'european', label: 'European', desc: 'Professional European', comp: EuropeanTemplate },
  { value: 'classic', label: 'Classic', desc: 'Traditional timeless', comp: ClassicTemplate },
  { value: 'minimal', label: 'Minimal', desc: 'Clean, focused & ATS-friendly', comp: MinimalTemplate },
  { value: 'executive', label: 'Executive', desc: 'Confident leadership profile', comp: ExecutiveTemplate },
  { value: 'creative', label: 'Creative', desc: 'Expressive portfolio style', comp: CreativeTemplate },
  { value: 'studio', label: 'Studio', desc: 'Editorial and refined', comp: StudioTemplate },
  { value: 'bold', label: 'Bold', desc: 'A confident first impression', comp: BoldTemplate },
  { value: 'compact', label: 'Compact', desc: 'More story on one page', comp: CompactTemplate },
  { value: 'monochrome', label: 'Monochrome', desc: 'Timeless black and white', comp: MonochromeTemplate },
];

export default function CVEditor() {
  const params = useParams();
  const router = useRouter();
  const rawId = Array.isArray(params.id) ? params.id[0] : params.id;
  const id = rawId as string;
  const isNew = id === 'new';
  const previewRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('personal');
  const [savingMsg, setSavingMsg] = useState('');
  const [cv, setCV] = useState<any>({
    title: 'My CV',
    template: 'modern',
    personalInfo: { firstName: '', lastName: '', email: '', phone: '', address: '', title: '', summary: '', photo: '' },
    experience: [],
    education: [],
    skills: [],
    languages: [],
    certifications: [],
    references: [],
    customSections: [],
    color: '#16a34a',
    fontSize: 'medium',
  });

  useEffect(() => {
    if (!isNew && id) {
      cvAPI.getCV(id).then(res => setCV(res.data));
    }
  }, [id, isNew]);

  const update = (path: string, value: any) => {
    const keys = path.split('.');
    setCV((prev: any) => {
      const clone = JSON.parse(JSON.stringify(prev));
      let current = clone;
      for (let i = 0; i < keys.length - 1; i++) current = current[keys[i]];
      current[keys[keys.length - 1]] = value;
      return clone;
    });
  };

  const addItem = (key: string, item: any) => {
    setCV((prev: any) => ({ ...prev, [key]: [...prev[key], item] }));
  };

  const removeItem = (key: string, idx: number) => {
    setCV((prev: any) => ({ ...prev, [key]: prev[key].filter((_: any, i: number) => i !== idx) }));
  };

  const updateItem = (key: string, idx: number, field: string, value: any) => {
    setCV((prev: any) => {
      const items = [...prev[key]];
      items[idx] = { ...items[idx], [field]: value };
      return { ...prev, [key]: items };
    });
  };

  const handleSave = async () => {
    setSavingMsg('Saving...');
    try {
      if (isNew) {
        await cvAPI.createCV(cv);
      } else {
        if (id) await cvAPI.updateCV(id, cv);
      }
      setSavingMsg('Saved!');
      setTimeout(() => setSavingMsg(''), 2000);
    } catch {
      setSavingMsg('Error saving');
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    const res = await uploadAPI.cvPhoto(fd);
    update('personalInfo.photo', res.data.url);
  };

  const handleDownload = () => {
    const el = previewRef.current;
    if (!el) return;
    const opt: any = {
      margin: 0.5,
      filename: `${cv.personalInfo.firstName || 'CV'}_${cv.personalInfo.lastName || ''}_CV.pdf`.trim(),
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    };
    html2pdf().set(opt).from(el).save();
  };

  const handlePrint = () => {
    const el = previewRef.current;
    if (!el) {
      window.print();
      return;
    }
    const win = window.open('', '_blank');
    if (!win) { window.print(); return; }
    const styles = Array.from(document.styleSheets)
      .map((ss) => {
        try {
          return Array.from(ss.cssRules || []).map((r) => r.cssText).join('');
        } catch { return ''; }
      }).join('');
    win.document.write(`<html><head><style>${styles}</style></head><body>${el.innerHTML}</body></html>`);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); win.close(); }, 500);
  };

  const curTemplate = templates.find(t => t.value === cv.template) || templates[0];
  const TemplateComp = curTemplate.comp;

  const tabs = ['personal', 'experience', 'education', 'skills', 'languages', 'certifications', 'references'];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-700 px-6 py-6 text-white shadow-lg shadow-emerald-950/10 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/jobseeker/cv')} aria-label="Back to CV library" className="rounded-xl border border-white/20 bg-white/10 p-2.5 transition hover:bg-white/20"><FiArrowLeft /></button>
          <div>
            <input value={cv.title} onChange={e => update('title', e.target.value)} aria-label="CV title" className="w-48 border-none bg-transparent text-2xl font-bold text-white placeholder:text-white/50 focus:outline-none" />
            <p className="text-sm text-emerald-100">Your career story, beautifully presented · {curTemplate.label} template</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={handleDownload} className="flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/20"><FiDownload /> PDF</button>
          <button onClick={handlePrint} className="flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/20"><FiPrinter /> Print</button>
          <button onClick={handleSave} className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-bold text-emerald-900 shadow transition hover:bg-emerald-50"><FiSave /> {savingMsg || 'Save CV'}</button>
        </div>
      </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-lg font-bold">Choose your style</h2><p className="mt-1 text-sm text-slate-500">Switch anytime. Your information stays in place.</p></div><label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">Accent color<input aria-label="Template accent color" type="color" value={cv.color} onChange={e => update('color', e.target.value)} className="h-9 w-10 cursor-pointer rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800" /></label></div>
        <div className="flex snap-x gap-3 overflow-x-auto pb-2">
          {templates.map((t, i) => (
            <button key={t.value} onClick={() => update('template', t.value)} aria-pressed={cv.template === t.value} className={`group w-[132px] flex-none snap-start rounded-xl border p-2 text-left transition ${cv.template === t.value ? 'border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-600/15 dark:bg-emerald-950/30' : 'border-slate-200 hover:border-emerald-300 dark:border-slate-700'}`}>
              <div className="mb-2 h-[72px] overflow-hidden rounded-lg bg-slate-100 p-2 dark:bg-slate-800"><div className="h-full rounded-sm bg-white p-1.5 shadow-sm dark:bg-slate-950"><div className="h-1.5 w-2/3 rounded" style={{ backgroundColor: ['#087f5b','#94a3b8','#334155','#cbd5e1','#0f172a','#8b5cf6','#0f766e','#e11d48','#64748b','#111827'][i] }} /><div className="mt-1.5 h-1 w-1/2 rounded bg-slate-200" /><div className="mt-2 space-y-1"><div className="h-1 rounded bg-slate-100 dark:bg-slate-800"/><div className="h-1 w-4/5 rounded bg-slate-100 dark:bg-slate-800"/><div className="h-1 w-3/5 rounded bg-slate-100 dark:bg-slate-800"/></div></div></div>
              <span className="block truncate text-xs font-bold">{t.label}</span><span className="mt-0.5 block truncate text-[9px] text-slate-500">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[180px_minmax(0,1fr)_minmax(340px,.9fr)]">
        <nav aria-label="CV sections" className="card flex flex-col gap-1.5 p-3 lg:sticky lg:top-6 lg:h-fit">
          <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">CV sections</p>
          {tabs.map((tab, index) => (
            <button key={tab} onClick={() => setActiveTab(tab)} aria-current={activeTab === tab ? 'page' : undefined} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold capitalize transition ${activeTab === tab ? 'bg-emerald-700 text-white shadow-md shadow-emerald-900/15' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}><span className={`flex h-6 w-6 items-center justify-center rounded-lg text-[10px] ${activeTab === tab ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800'}`}>{String(index + 1).padStart(2, '0')}</span>{tab}</button>
          ))}
        </nav>

        <div className="min-w-0 space-y-4">
          {activeTab === 'personal' && (
            <div className="card space-y-4">
              <h3 className="font-semibold">Personal Information</h3>
              <div className="relative group w-24 h-24 mb-2">
                {cv.personalInfo.photo ? (
                  <img src={cv.personalInfo.photo} alt="" className="w-24 h-24 rounded-full object-cover border-2 border-slate-200" />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <FiCamera className="text-2xl" />
                  </div>
                )}
                <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition">
                  <FiCamera className="text-white" />
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input value={cv.personalInfo.firstName} onChange={e => update('personalInfo.firstName', e.target.value)} className="input-field" placeholder="First Name" />
                <input value={cv.personalInfo.lastName} onChange={e => update('personalInfo.lastName', e.target.value)} className="input-field" placeholder="Last Name" />
                <input value={cv.personalInfo.email} onChange={e => update('personalInfo.email', e.target.value)} className="input-field" placeholder="Email" />
                <input value={cv.personalInfo.phone} onChange={e => update('personalInfo.phone', e.target.value)} className="input-field" placeholder="Phone" />
                <input value={cv.personalInfo.address} onChange={e => update('personalInfo.address', e.target.value)} className="input-field col-span-2" placeholder="Address" />
                <input value={cv.personalInfo.title} onChange={e => update('personalInfo.title', e.target.value)} className="input-field col-span-2" placeholder="Professional Title" />
                <textarea value={cv.personalInfo.summary} onChange={e => update('personalInfo.summary', e.target.value)} className="input-field col-span-2 h-24" placeholder="Professional Summary" />
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Work Experience</h3>
                <button onClick={() => addItem('experience', { company: '', position: '', location: '', startDate: '', endDate: '', current: false, description: '' })} className="btn-secondary text-sm flex items-center gap-1"><FiPlus /> Add</button>
              </div>
              {cv.experience.map((exp: any, i: number) => (
                <div key={i} className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Experience #{i + 1}</span>
                    <button onClick={() => removeItem('experience', i)} className="text-red-500"><FiTrash2 /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input value={exp.company} onChange={e => updateItem('experience', i, 'company', e.target.value)} className="input-field text-sm" placeholder="Company" />
                    <input value={exp.position} onChange={e => updateItem('experience', i, 'position', e.target.value)} className="input-field text-sm" placeholder="Position" />
                    <input value={exp.location} onChange={e => updateItem('experience', i, 'location', e.target.value)} className="input-field text-sm" placeholder="Location" />
                    <div className="flex gap-2">
                      <input type="date" value={exp.startDate} onChange={e => updateItem('experience', i, 'startDate', e.target.value)} className="input-field text-sm flex-1" />
                      {!exp.current && <input type="date" value={exp.endDate} onChange={e => updateItem('experience', i, 'endDate', e.target.value)} className="input-field text-sm flex-1" />}
                    </div>
                    <label className="flex items-center gap-2 text-sm col-span-2">
                      <input type="checkbox" checked={exp.current} onChange={e => updateItem('experience', i, 'current', e.target.checked)} className="rounded" />
                      Current position
                    </label>
                    <textarea value={exp.description} onChange={e => updateItem('experience', i, 'description', e.target.value)} className="input-field text-sm col-span-2 h-20" placeholder="Description" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'education' && (
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Education</h3>
                <button onClick={() => addItem('education', { institution: '', degree: '', field: '', startDate: '', endDate: '', grade: '' })} className="btn-secondary text-sm flex items-center gap-1"><FiPlus /> Add</button>
              </div>
              {cv.education.map((edu: any, i: number) => (
                <div key={i} className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Education #{i + 1}</span>
                    <button onClick={() => removeItem('education', i)} className="text-red-500"><FiTrash2 /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input value={edu.institution} onChange={e => updateItem('education', i, 'institution', e.target.value)} className="input-field text-sm" placeholder="Institution" />
                    <input value={edu.degree} onChange={e => updateItem('education', i, 'degree', e.target.value)} className="input-field text-sm" placeholder="Degree" />
                    <input value={edu.field} onChange={e => updateItem('education', i, 'field', e.target.value)} className="input-field text-sm" placeholder="Field of Study" />
                    <div className="flex gap-2">
                      <input type="date" value={edu.startDate} onChange={e => updateItem('education', i, 'startDate', e.target.value)} className="input-field text-sm flex-1" />
                      <input type="date" value={edu.endDate} onChange={e => updateItem('education', i, 'endDate', e.target.value)} className="input-field text-sm flex-1" />
                    </div>
                    <input value={edu.grade} onChange={e => updateItem('education', i, 'grade', e.target.value)} className="input-field text-sm" placeholder="Grade/GPA" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Skills</h3>
                <button onClick={() => addItem('skills', { name: '', level: 3 })} className="btn-secondary text-sm flex items-center gap-1"><FiPlus /> Add</button>
              </div>
              {cv.skills.map((skill: any, i: number) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                  <input value={skill.name} onChange={e => updateItem('skills', i, 'name', e.target.value)} className="input-field text-sm flex-1" placeholder="Skill name" />
                  <input type="range" min={1} max={5} value={skill.level} onChange={e => updateItem('skills', i, 'level', Number(e.target.value))} className="w-24" />
                  <span className="text-sm text-slate-500 w-8">{skill.level}/5</span>
                  <button onClick={() => removeItem('skills', i)} className="text-red-500"><FiTrash2 /></button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'languages' && (
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Languages</h3>
                <button onClick={() => addItem('languages', { name: '', proficiency: 'Intermediate' })} className="btn-secondary text-sm flex items-center gap-1"><FiPlus /> Add</button>
              </div>
              {cv.languages.map((lang: any, i: number) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                  <input value={lang.name} onChange={e => updateItem('languages', i, 'name', e.target.value)} className="input-field text-sm flex-1" placeholder="Language" />
                  <select value={lang.proficiency} onChange={e => updateItem('languages', i, 'proficiency', e.target.value)} className="input-field text-sm">
                    {['Beginner', 'Intermediate', 'Advanced', 'Native'].map(p => <option key={p}>{p}</option>)}
                  </select>
                  <button onClick={() => removeItem('languages', i)} className="text-red-500"><FiTrash2 /></button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'certifications' && (
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Certifications</h3>
                <button onClick={() => addItem('certifications', { name: '', issuer: '', date: '', url: '' })} className="btn-secondary text-sm flex items-center gap-1"><FiPlus /> Add</button>
              </div>
              {cv.certifications.map((cert: any, i: number) => (
                <div key={i} className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Certification #{i + 1}</span>
                    <button onClick={() => removeItem('certifications', i)} className="text-red-500"><FiTrash2 /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input value={cert.name} onChange={e => updateItem('certifications', i, 'name', e.target.value)} className="input-field text-sm" placeholder="Certification name" />
                    <input value={cert.issuer} onChange={e => updateItem('certifications', i, 'issuer', e.target.value)} className="input-field text-sm" placeholder="Issuer" />
                    <input type="date" value={cert.date} onChange={e => updateItem('certifications', i, 'date', e.target.value)} className="input-field text-sm" />
                    <input value={cert.url} onChange={e => updateItem('certifications', i, 'url', e.target.value)} className="input-field text-sm" placeholder="URL (optional)" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'references' && (
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">References</h3>
                <button onClick={() => addItem('references', { name: '', position: '', company: '', email: '', phone: '' })} className="btn-secondary text-sm flex items-center gap-1"><FiPlus /> Add</button>
              </div>
              {cv.references.map((ref: any, i: number) => (
                <div key={i} className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Reference #{i + 1}</span>
                    <button onClick={() => removeItem('references', i)} className="text-red-500"><FiTrash2 /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input value={ref.name} onChange={e => updateItem('references', i, 'name', e.target.value)} className="input-field text-sm" placeholder="Name" />
                    <input value={ref.position} onChange={e => updateItem('references', i, 'position', e.target.value)} className="input-field text-sm" placeholder="Position" />
                    <input value={ref.company} onChange={e => updateItem('references', i, 'company', e.target.value)} className="input-field text-sm" placeholder="Company" />
                    <input value={ref.email} onChange={e => updateItem('references', i, 'email', e.target.value)} className="input-field text-sm" placeholder="Email" />
                    <input value={ref.phone} onChange={e => updateItem('references', i, 'phone', e.target.value)} className="input-field text-sm" placeholder="Phone" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <div className="card lg:sticky lg:top-6">
            <h3 className="font-semibold mb-4">Preview — {curTemplate.label}</h3>
            <div id="cv-preview" ref={previewRef} className="rounded-lg overflow-hidden shadow-sm border" style={{ width: '210mm', maxWidth: '100%', transform: 'scale(0.7)', transformOrigin: 'top left' }}>
              <TemplateComp cv={cv} />
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={handleDownload} className="btn-primary text-sm flex-1 flex items-center justify-center gap-2"><FiDownload /> Download PDF</button>
              <button onClick={handlePrint} className="btn-secondary text-sm flex items-center gap-2"><FiPrinter /> Print</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
