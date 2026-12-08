'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { jobsAPI, categoriesAPI } from '@/lib/api';
import { FiBriefcase, FiUsers, FiTrendingUp, FiSearch, FiMapPin, FiClock, FiArrowRight, FiChevronDown, FiSun, FiMoon, FiCheckCircle } from 'react-icons/fi';

export default function Home() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [jobs, setJobs] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    jobsAPI.getJobs({ limit: 6 }).then(res => setJobs(res.data.jobs || [])).catch(() => {});
    categoriesAPI.getCategories().then(res => setCategories(res.data || [])).catch(() => {});
  }, []);

  const dashboardHref = user ? `/${user.role === 'admin' ? 'admin' : user.role === 'employee' ? 'employee' : 'jobseeker'}/dashboard` : '/login';
  const initials = user?.profile?.firstName && user?.profile?.lastName
    ? `${user.profile.firstName[0]}${user.profile.lastName[0]}`.toUpperCase()
    : user?.email?.[0].toUpperCase() || '?';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/jobs?search=${encodeURIComponent(search)}&location=${encodeURIComponent(location)}`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"><FiBriefcase className="text-xl" /></div>
            <span className="text-lg font-bold tracking-tight">Pramod<span className="text-emerald-600">Portal</span></span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <Link className="text-sm font-medium text-slate-600 transition hover:text-emerald-700 dark:text-slate-300" href="/jobs">Find jobs</Link>
            <Link className="text-sm font-medium text-slate-600 transition hover:text-emerald-700 dark:text-slate-300" href="/register?role=employee">For employers</Link>
            <a className="text-sm font-medium text-slate-600 transition hover:text-emerald-700 dark:text-slate-300" href="#how-it-works">How it works</a>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Toggle color theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="rounded-full p-2.5 text-slate-500 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">{theme === 'dark' ? <FiSun /> : <FiMoon />}</button>
            {user ? <div className="relative" ref={dropdownRef}>
              <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-2 rounded-full border border-slate-200 p-1 pr-3 dark:border-slate-700"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">{initials}</span><FiChevronDown className="text-slate-500" /></button>
              {dropdownOpen && <div className="absolute right-0 top-full mt-3 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900"><p className="px-3 py-2 text-sm font-semibold">{user.profile?.firstName} {user.profile?.lastName}</p><Link href={dashboardHref} onClick={() => setDropdownOpen(false)} className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800">Dashboard</Link><button onClick={() => { setDropdownOpen(false); logout(); window.location.href = '/'; }} className="w-full rounded-xl px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950">Log out</button></div>}
            </div> : <Link href="/login" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block dark:text-slate-200 dark:hover:bg-slate-800">Log in</Link>}
            <Link href={user ? dashboardHref : '/register'} className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700">{user ? 'Dashboard' : 'Get started'}</Link>
          </div>
        </div>
      </nav>

      <main>
        <section className="relative overflow-hidden bg-[#f5f8f5] dark:bg-slate-900">
          <div className="absolute -right-24 -top-32 h-[500px] w-[500px] rounded-full bg-emerald-200/50 blur-3xl dark:bg-emerald-900/20" />
          <div className="absolute -bottom-40 left-[-100px] h-[420px] w-[420px] rounded-full bg-lime-100/70 blur-3xl dark:bg-lime-900/10" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.12fr_.88fr]">
            <div className="max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-2 text-xs font-semibold text-emerald-800 shadow-sm dark:border-emerald-900 dark:bg-slate-900/80 dark:text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Your next opportunity starts here</div>
              <h1 className="text-5xl font-bold leading-[1.06] tracking-[-.045em] sm:text-6xl lg:text-[68px]">Make your next move <span className="text-emerald-700 dark:text-emerald-400">count.</span></h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">Discover meaningful work, meet great teams, and take the next step in your career with confidence.</p>
              <form onSubmit={handleSearch} className="mt-9 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl shadow-slate-900/[.07] dark:border-slate-700 dark:bg-slate-950 sm:flex sm:items-center">
                <label className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2"><FiSearch className="shrink-0 text-xl text-emerald-700" /><span className="sr-only">Job title or keyword</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Job title, skill, or keyword" className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" /></label>
                <div className="mx-3 hidden h-9 border-l border-slate-200 sm:block dark:border-slate-700" />
                <label className="flex min-w-0 flex-1 items-center gap-3 border-t border-slate-100 px-3 py-3 sm:border-0 sm:py-2 dark:border-slate-800"><FiMapPin className="shrink-0 text-xl text-emerald-700" /><span className="sr-only">Location</span><input value={location} onChange={e => setLocation(e.target.value)} placeholder="City or remote" className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" /></label>
                <button className="mt-2 w-full rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800 sm:mt-0 sm:w-auto">Search jobs</button>
              </form>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400"><span className="font-semibold text-slate-700 dark:text-slate-200">Popular:</span>{['Product Designer', 'Software Engineer', 'Marketing'].map(term => <button key={term} onClick={() => { setSearch(term); window.location.href = `/jobs?search=${encodeURIComponent(term)}`; }} className="hover:text-emerald-700">{term}</button>)}</div>
              <div className="mt-9 flex items-center gap-3"><div className="flex -space-x-2"><span className="h-9 w-9 rounded-full border-2 border-[#f5f8f5] bg-amber-200 dark:border-slate-900"/><span className="h-9 w-9 rounded-full border-2 border-[#f5f8f5] bg-sky-200 dark:border-slate-900"/><span className="h-9 w-9 rounded-full border-2 border-[#f5f8f5] bg-rose-200 dark:border-slate-900"/></div><p className="text-xs text-slate-500 dark:text-slate-400"><strong className="text-slate-800 dark:text-slate-200">A better way to work</strong><br />Built for people and teams</p></div>
            </div>
            <div className="relative mx-auto hidden w-full max-w-[470px] lg:block">
              <div className="absolute -left-8 top-16 z-10 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-800"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"><FiCheckCircle /></div><div><p className="text-xs font-bold">Profile viewed</p><p className="mt-1 text-[11px] text-slate-500">A team noticed your work</p></div></div></div>
              <div className="rounded-[32px] bg-emerald-800 p-7 pb-0 shadow-2xl shadow-emerald-950/20"><div className="mb-6 flex items-center justify-between text-white"><div><p className="text-sm font-medium text-emerald-200">Career opportunities</p><p className="mt-1 text-2xl font-bold">Find your fit</p></div><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10"><FiTrendingUp className="text-xl" /></div></div><div className="space-y-3 rounded-t-2xl bg-white p-4 dark:bg-slate-950">{[{ title: 'Senior Product Designer', company: 'Northstar Studio', icon: 'N', color: 'bg-indigo-100 text-indigo-700' }, { title: 'Frontend Engineer', company: 'Brightside Labs', icon: 'B', color: 'bg-amber-100 text-amber-700' }, { title: 'Growth Marketing Lead', company: 'Goodwell', icon: 'G', color: 'bg-rose-100 text-rose-700' }].map(item => <div key={item.title} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800"><div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold ${item.color}`}>{item.icon}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-bold text-slate-900 dark:text-white">{item.title}</p><p className="mt-1 text-[11px] text-slate-500">{item.company}</p></div><FiArrowRight className="text-slate-400" /></div>)}</div></div>
              <div className="absolute -bottom-5 -right-6 rounded-xl bg-white px-4 py-3 shadow-xl dark:bg-slate-800"><p className="text-lg font-bold text-slate-900 dark:text-white">Great work is out there.</p><p className="text-xs text-slate-500">Let’s help you find it.</p></div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-white py-7 dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 text-center sm:grid-cols-4 sm:px-8"><div><p className="text-2xl font-bold tracking-tight">New roles</p><p className="mt-1 text-xs text-slate-500">added every week</p></div><div><p className="text-2xl font-bold tracking-tight">Real teams</p><p className="mt-1 text-xs text-slate-500">ready to meet you</p></div><div><p className="text-2xl font-bold tracking-tight">Simple search</p><p className="mt-1 text-xs text-slate-500">less time browsing</p></div><div><p className="text-2xl font-bold tracking-tight">Your next step</p><p className="mt-1 text-xs text-slate-500">starts right here</p></div></div>
        </section>

        {categories.length > 0 && <section className="py-16 sm:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mb-8 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-700">Explore by interest</p><h2 className="mt-2 text-3xl font-bold tracking-tight">Find your field</h2></div><Link href="/jobs" className="hidden items-center gap-2 text-sm font-semibold text-emerald-700 sm:flex">All categories <FiArrowRight /></Link></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{categories.slice(0, 8).map((category: any, i: number) => <Link key={category._id || category.name} href={`/jobs?category=${encodeURIComponent(category._id || category.name)}`} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"><div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${['bg-emerald-50 text-emerald-700','bg-violet-50 text-violet-700','bg-amber-50 text-amber-700','bg-sky-50 text-sky-700'][i % 4]}`}><FiBriefcase /></div><p className="font-semibold group-hover:text-emerald-700">{category.name}</p><p className="mt-1 text-xs text-slate-500">Explore opportunities <span className="inline-block transition group-hover:translate-x-1">→</span></p></Link>)}</div></div></section>}

        <section className="bg-[#f7f9f7] py-16 dark:bg-slate-900/60 sm:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mb-8 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-700">Handpicked for you</p><h2 className="mt-2 text-3xl font-bold tracking-tight">Latest opportunities</h2><p className="mt-2 text-sm text-slate-500">A few places where you could do your best work.</p></div><Link href="/jobs" className="hidden items-center gap-2 text-sm font-semibold text-emerald-700 sm:flex">Browse all jobs <FiArrowRight /></Link></div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{jobs.map((job: any) => <Link key={job._id} href={`/jobs/${job._id}`} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-900/[.06] dark:border-slate-800 dark:bg-slate-950"><div className="flex items-start gap-4"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"><FiBriefcase className="text-xl" /></div><div className="min-w-0 flex-1"><h3 className="truncate font-bold transition group-hover:text-emerald-700">{job.title}</h3><p className="mt-1 truncate text-sm text-slate-500">{job.companyName}</p></div><FiArrowRight className="mt-1 text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-700" /></div><div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"><FiMapPin className="mr-1 inline" />{job.location}</span><span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"><FiClock className="mr-1 inline" />{job.employmentType}</span></div></Link>)}</div>
          {jobs.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 py-14 text-center text-sm text-slate-500 dark:border-slate-700">New opportunities are on their way. Check back soon.</div>}
          <div className="mt-8 text-center sm:hidden"><Link href="/jobs" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold dark:border-slate-700">Browse all jobs <FiArrowRight /></Link></div>
        </div></section>

        <section id="how-it-works" className="py-16 sm:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mx-auto mb-12 max-w-xl text-center"><p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-700">A simpler job search</p><h2 className="mt-2 text-3xl font-bold tracking-tight">A good next step, made easier</h2><p className="mt-3 text-slate-500">Everything you need to move forward, all in one place.</p></div><div className="grid gap-5 md:grid-cols-3">{[{ icon: FiSearch, title: 'Discover the right role', desc: 'Search opportunities that fit your skills, goals, and the way you want to work.' }, { icon: FiUsers, title: 'Meet great teams', desc: 'Get to know employers and find a place where your work can make a difference.' }, { icon: FiTrendingUp, title: 'Move forward', desc: 'Keep your applications organized and make every next step with confidence.' }].map((item, i) => <div key={item.title} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800"><span className="text-xs font-bold text-emerald-700">0{i + 1}</span><div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"><item.icon className="text-xl" /></div><h3 className="mt-5 text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{item.desc}</p></div>)}</div></div></section>

        <section className="px-5 pb-16 sm:px-8 sm:pb-20"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-emerald-800 px-7 py-10 text-white sm:flex-row sm:items-center sm:px-12"><div><p className="text-sm font-semibold text-emerald-200">Ready for what’s next?</p><h2 className="mt-2 text-3xl font-bold tracking-tight">Your next opportunity is waiting.</h2></div><div className="flex gap-3"><Link href="/jobs" className="rounded-full bg-white px-5 py-3 text-sm font-bold text-emerald-900 transition hover:bg-emerald-50">Explore jobs</Link><Link href="/register?role=employee" className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Hire talent</Link></div></div></section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"><Link href="/" className="flex items-center gap-2 font-bold"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white"><FiBriefcase /></span>Pramod<span className="-ml-2 text-emerald-600">Portal</span></Link><div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500"><Link href="/jobs" className="hover:text-emerald-700">Find jobs</Link><Link href="/register?role=employee" className="hover:text-emerald-700">For employers</Link><Link href="/help" className="hover:text-emerald-700">Help center</Link></div><p className="text-xs text-slate-400">© {new Date().getFullYear()} Pramod Portal</p></div></footer>
    </div>
  );
}
