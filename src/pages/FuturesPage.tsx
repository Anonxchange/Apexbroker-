import { useEffect } from 'react';
import { useRouter } from '../context/RouterContext';

export function FuturesPage() {
  const { navigate } = useRouter();

  useEffect(() => {
    document.title = 'Futures – Apexbridge Funded';
    document.body.className = 'bg-[#060913] text-white antialiased';
  }, []);

  return (
    <div className="min-h-screen bg-[#060913] text-white flex items-center justify-center p-6">
      <div className="max-w-lg w-full bg-[#0D1326] border border-slate-800 rounded-2xl p-8 space-y-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          Apexbridge Funded · Standalone Futures Route
        </p>
        <h1 className="text-2xl font-bold text-white">Futures Pages Ready</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          This route uses the standalone <span className="font-mono text-sky-300">FuturesLayout</span>{' '}
          without the shared marketing header and footer. Upload your Futures HTML file(s) when
          ready and they will connect directly here.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-5 py-2.5 text-sm font-medium bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-lg transition-colors cursor-pointer"
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={() => navigate('/synthetic')}
            className="px-5 py-2.5 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors cursor-pointer"
          >
            Synthetic
          </button>
          <button
            type="button"
            onClick={() => navigate('/about')}
            className="px-5 py-2.5 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-5 py-2.5 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors cursor-pointer"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => navigate('/affiliate')}
            className="px-5 py-2.5 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors cursor-pointer"
          >
            Affiliate
          </button>
        </div>
      </div>
    </div>
  );
}
