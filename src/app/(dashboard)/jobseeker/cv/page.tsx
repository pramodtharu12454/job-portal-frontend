'use client';

import { useEffect, useRef, useState } from 'react';
import { cvAPI } from '@/lib/api';
import Link from 'next/link';
import { FiFileText, FiPlus, FiDownload, FiPrinter, FiCopy, FiTrash2, FiEdit2, FiEye } from 'react-icons/fi';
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

const templateComps: Record<string, any> = {
  modern: ModernTemplate,
  european: EuropeanTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  executive: ExecutiveTemplate,
  creative: CreativeTemplate,
  studio: StudioTemplate,
  bold: BoldTemplate,
  compact: CompactTemplate,
  monochrome: MonochromeTemplate,
};

const templateLabels: Record<string, string> = {
  modern: 'Modern', european: 'European', classic: 'Classic', minimal: 'Minimal', executive: 'Executive', creative: 'Creative', studio: 'Studio', bold: 'Bold', compact: 'Compact', monochrome: 'Monochrome',
};

export default function CVBuilder() {
  const [cvs, setCVs] = useState<any[]>([]);
  const [previewing, setPreviewing] = useState<any>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => { cvAPI.getCVs().then(res => setCVs(res.data)); }, []);

  const handleDuplicate = async (id: string) => {
    await cvAPI.duplicateCV(id);
    cvAPI.getCVs().then(res => setCVs(res.data));
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this CV?')) {
      await cvAPI.deleteCV(id);
      cvAPI.getCVs().then(res => setCVs(res.data));
    }
  };

  const handleDownload = (cv: any) => {
    const el = document.getElementById(`cv-preview-${cv._id}`);
    if (!el) return;
    const opt: any = {
      margin: 0.5,
      filename: `${cv.personalInfo?.firstName || 'CV'}_${cv.personalInfo?.lastName || ''}_CV.pdf`.trim(),
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    };
    html2pdf().set(opt).from(el).save();
  };

  const handlePrint = (cv: any) => {
    const el = document.getElementById(`cv-preview-${cv._id}`);
    if (!el) return;
    const win = window.open('', '_blank');
    if (!win) { window.print(); return; }
    const styles = Array.from(document.styleSheets)
      .map((ss) => {
        try { return Array.from(ss.cssRules || []).map((r) => r.cssText).join(''); }
        catch { return ''; }
      }).join('');
    win.document.write(`<html><head><style>${styles}</style></head><body>${el.innerHTML}</body></html>`);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); win.close(); }, 500);
  };

  return (
    <div className="space-y-7">
      <div className="rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-700 px-6 py-8 text-white shadow-lg shadow-emerald-950/10 sm:px-9">
        <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-200">Career studio</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Your story, well told.</h1>
          <p className="mt-2 max-w-lg text-sm text-emerald-100">Build a polished CV that makes the right first impression. Choose a style, make it yours, and export when you’re ready.</p>
        </div>
        <Link href="/jobseeker/cv/new" className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-emerald-900 shadow-md transition hover:bg-emerald-50">
          <FiPlus /> Create a CV
        </Link>
      </div>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-4">{[{ value: cvs.length, label: 'CVs created' }, { value: '10', label: 'Design styles' }, { value: 'PDF', label: 'Ready to share' }].map(item => <div key={item.label} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900"><p className="text-xl font-bold tracking-tight sm:text-2xl">{item.value}</p><p className="mt-1 text-[11px] text-slate-500 sm:text-xs">{item.label}</p></div>)}</div>

      {cvs.length === 0 ? (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_.8fr]">
            <div><span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">Start with a great first page</span><h3 className="mt-4 text-2xl font-bold tracking-tight">Create a CV that feels like you.</h3><p className="mt-2 max-w-md text-sm leading-6 text-slate-500">Choose from ten carefully designed layouts, add your experience, and download a clean PDF whenever you need it.</p><Link href="/jobseeker/cv/new" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"><FiPlus /> Create your first CV</Link></div>
            <div className="mx-auto grid w-full max-w-sm grid-cols-3 items-end gap-3">{['minimal', 'executive', 'creative'].map((name, i) => <div key={name} className={`aspect-[.72] rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-950 ${i === 1 ? '-translate-y-5' : ''}`}><div className={`h-2 w-4/5 rounded ${['bg-slate-800','bg-emerald-800','bg-violet-600'][i]}`}/><div className="mt-2 h-1 w-2/3 rounded bg-slate-200"/><div className="mt-4 space-y-1.5"><div className="h-1 rounded bg-slate-100 dark:bg-slate-800"/><div className="h-1 w-4/5 rounded bg-slate-100 dark:bg-slate-800"/><div className="h-1 w-3/5 rounded bg-slate-100 dark:bg-slate-800"/></div><div className="mt-4 h-1 w-1/2 rounded bg-slate-200"/><div className="mt-2 space-y-1.5"><div className="h-1 rounded bg-slate-100 dark:bg-slate-800"/><div className="h-1 w-4/5 rounded bg-slate-100 dark:bg-slate-800"/></div></div>)}</div>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {cvs.map((cv: any) => {
            const T = templateComps[cv.template] || ModernTemplate;
            return (
              <div key={cv._id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-900/[.06] dark:border-slate-800 dark:bg-slate-900">
                <button onClick={() => { setPreviewing(cv); document.getElementById('cv-preview-modal')?.classList.remove('hidden'); }} className="block h-64 w-full overflow-hidden bg-slate-100 p-4 text-left dark:bg-slate-800">
                  <div className="mx-auto w-[210px] origin-top scale-[.92] overflow-hidden rounded-sm shadow-lg transition duration-300 group-hover:scale-[.97]"><T cv={cv} /></div>
                </button>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate font-bold">{cv.title}</h3><p className="mt-1 text-xs text-slate-500">{templateLabels[cv.template] || 'Modern'} style · Updated {new Date(cv.updatedAt).toLocaleDateString()}</p></div><span className="rounded-lg bg-emerald-50 p-2 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"><FiFileText /></span></div>
                  <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Link href={`/jobseeker/cv/${cv._id}`} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800"><FiEdit2 /> Edit CV</Link>
                  <button aria-label="Preview CV" onClick={() => { setPreviewing(cv); document.getElementById('cv-preview-modal')?.classList.remove('hidden'); }} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><FiEye /></button>
                  <button aria-label="Download PDF" onClick={() => handleDownload(cv)} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><FiDownload /></button>
                  <button aria-label="Duplicate CV" onClick={() => handleDuplicate(cv._id)} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><FiCopy /></button>
                  <button aria-label="Delete CV" onClick={() => handleDelete(cv._id)} className="rounded-xl border border-slate-200 p-2.5 text-rose-500 hover:bg-rose-50 dark:border-slate-700 dark:hover:bg-rose-950"><FiTrash2 /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div id="cv-preview-modal" className="hidden fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) document.getElementById('cv-preview-modal')?.classList.add('hidden'); }}>
        <div className="bg-white rounded-2xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">{previewing?.title}</h3>
            <button onClick={() => document.getElementById('cv-preview-modal')?.classList.add('hidden')} className="text-slate-500 hover:text-slate-700 text-xl">&times;</button>
          </div>
          {previewing && (
            <div id={`cv-preview-${previewing._id}`}>
              {(() => {
                const PT = templateComps[previewing.template] || ModernTemplate;
                return <PT cv={previewing} />;
              })()}
            </div>
          )}
          {previewing && (
            <div className="flex gap-2 mt-4">
              <button onClick={() => handleDownload(previewing)} className="btn-primary text-sm flex-1 flex items-center justify-center gap-2"><FiDownload /> Download PDF</button>
              <button onClick={() => handlePrint(previewing)} className="btn-secondary text-sm flex items-center gap-2"><FiPrinter /> Print</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
