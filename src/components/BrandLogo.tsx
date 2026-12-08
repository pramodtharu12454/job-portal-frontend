import Link from 'next/link';

export default function BrandLogo({ size = 'md', onClick }: { size?: 'sm' | 'md' | 'lg'; onClick?: () => void }) {
  const dimensions = size === 'lg' ? 'h-11 w-11 rounded-2xl' : size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-10 w-10 rounded-xl';
  const iconSize = size === 'lg' ? 'h-6 w-6' : size === 'sm' ? 'h-[18px] w-[18px]' : 'h-[21px] w-[21px]';
  const textSize = size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <Link href="/" onClick={onClick} aria-label="Pramod Portal home" className="group inline-flex items-center gap-2.5">
      <span className={`${dimensions} flex shrink-0 items-center justify-center bg-gradient-to-br from-emerald-500 to-emerald-800 text-white shadow-lg shadow-emerald-800/20 transition duration-300 group-hover:-rotate-3 group-hover:scale-105`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={iconSize}>
          <path d="M3.5 8.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-10Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 6.5v-2a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 4.5v2M3.5 11h17M10 11v2h4v-2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
          <path d="m19.4 2.2.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z" fill="#f5d36b" />
        </svg>
      </span>
      <span className={`${textSize} whitespace-nowrap font-bold tracking-tight text-slate-900 dark:text-white`}>Pramod<span className="text-emerald-600">Portal</span></span>
    </Link>
  );
}
