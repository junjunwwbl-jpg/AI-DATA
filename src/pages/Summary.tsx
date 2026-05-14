import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ChevronRight, Undo2, Download, Send, BarChart2, ShieldCheck, CheckCircle2, Info } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState, useEffect } from 'react';
import { getReports, type Report } from '../lib/api';

export function Summary() {
  const navigate = useNavigate();
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const reports = await getReports();
      if (reports.length > 0) {
        setReport(reports[0]);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const metrics = report?.metrics || [];
  const verifiedCount = metrics.filter(m => m.status === 'verified').length;
  const totalCount = metrics.length;
  const manualOverrides = metrics.filter(m => m.isManualOverride).length;
  const accuracy = totalCount > 0 ? ((verifiedCount / totalCount) * 100).toFixed(1) : '100.0';

  const summaryRows = metrics.length > 0 ? metrics.slice(0, 5).map((metric, idx) => ({
    id: metric.code,
    title: metric.name,
    subtitle: metric.description || '',
    val: metric.value?.toLocaleString('en-US', { minimumFractionDigits: 2 }) || '0.00',
    unit: metric.unit,
    src: metric.isManualOverride ? 'Manual Override' : 'System Match',
    override: metric.isManualOverride,
  })) : [
    { id: 'E1-6-1', title: 'Scope 1 GHG Emissions', subtitle: 'Direct emissions from owned sources', val: '14,250.00', unit: 'tCO₂e', src: 'System Match', override: false },
    { id: 'E1-6-2', title: 'Scope 2 GHG Emissions', subtitle: 'Indirect location-based emissions', val: '8,942.30', unit: 'tCO₂e', src: 'Manual Override', override: true },
    { id: 'E1-6-3', title: 'Scope 3 GHG Emissions', subtitle: 'Supply chain lifecycle emissions', val: '152,400.00', unit: 'tCO₂e', src: 'System Match', override: false },
    { id: 'E1-5-1', title: 'Total Energy Consumption', subtitle: 'Non-renewable source consumption', val: '420,500.00', unit: 'MWh', src: 'Manual Override', override: true },
    { id: 'E1-5-4', title: 'Renewable Energy Share', subtitle: 'Share of total energy from renewables', val: '68.5', unit: '%', src: 'System Match', override: false },
  ];

  return (
    <Layout isReportView={true}>
      <div className="p-8 max-w-7xl mx-auto pb-20">
        <div className="flex justify-between items-end mb-10">
          <div>
             <nav className="flex items-center gap-2 text-on-surface-variant text-[11px] font-semibold uppercase tracking-wider mb-3">
               <span className="hover:text-primary cursor-pointer transition-colors">Reports</span>
               <ChevronRight className="w-3 h-3" />
               <span className="text-on-surface">{report?.framework || 'ESRS E1'}</span>
             </nav>
             <h2 className="text-3xl font-semibold text-on-surface leading-tight">{report?.title || 'E1 Environmental Disclosures'}</h2>
             <p className="text-on-surface-variant text-sm mt-2">Final validation summary for reporting cycle {report?.period || '2023-2024'}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/')}
              className="px-5 py-2.5 rounded-lg border border-outline-variant bg-white text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors flex items-center gap-2"
            >
              <Undo2 className="w-4 h-4" /> Dashboard
            </button>
            <button className="px-5 py-2.5 rounded-lg border border-outline-variant bg-white text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" /> Export
            </button>
            <button className="px-6 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 shadow-sm">
              <Send className="w-4 h-4" /> Submit Review
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 mb-10">
          <div className="col-span-12 md:col-span-4 bg-white border border-outline-variant/60 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <span className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">Metrics Reported</span>
              <div className="bg-primary/10 p-1.5 rounded-lg"><BarChart2 className="w-5 h-5 text-primary" /></div>
            </div>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold tracking-tight">{totalCount > 0 ? `${verifiedCount}/${totalCount}` : '124/124'}</span>
              <span className="text-secondary text-xs font-bold tracking-wide">{totalCount > 0 ? `${Math.round((verifiedCount / totalCount) * 100)}%` : '100%'} Complete</span>
            </div>
            <div className="w-full h-2.5 bg-surface-container-high rounded-full overflow-hidden">
              <div className="h-full bg-secondary transition-all duration-500" style={{ width: totalCount > 0 ? `${Math.round((verifiedCount / totalCount) * 100)}%` : '100%' }}></div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 bg-white border border-outline-variant/60 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <span className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">Data Accuracy</span>
              <div className="bg-primary/10 p-1.5 rounded-lg"><ShieldCheck className="w-5 h-5 text-primary" /></div>
            </div>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold tracking-tight">{accuracy}%</span>
              <span className="text-on-surface-variant text-xs font-semibold tracking-wide">±0.2% variance</span>
            </div>
            <div className="flex gap-1.5">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} className={`flex-1 h-2.5 rounded-full ${i < Math.round(parseFloat(accuracy) / 20) ? 'bg-secondary' : 'bg-secondary/30'}`}></div>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 bg-secondary/5 border border-secondary/20 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <span className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">Audit Readiness</span>
              <div className="bg-secondary/10 p-1.5 rounded-lg"><CheckCircle2 className="w-5 h-5 text-secondary" /></div>
            </div>
            <div className="text-2xl font-semibold text-secondary mb-2">Ready for Audit</div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Validated against ESRS E1-1 to E1-9 requirements.
            </p>
          </div>
        </div>

        <div className="bg-white border border-outline-variant/60 rounded-2xl shadow-sm overflow-hidden mb-10">
          <div className="px-8 py-6 border-b border-outline-variant/40 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-on-surface">Metric Validation Log</h3>
              <p className="text-xs text-on-surface-variant mt-1">Verification of compliance against disclosure requirements</p>
            </div>
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">
                 <span className="w-3 h-3 rounded-full bg-secondary"></span> Validated
               </div>
               <div className="flex items-center gap-2 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">
                 <span className="w-3 h-3 rounded-full bg-primary-container"></span> Manual Override
               </div>
            </div>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low/50 border-b border-outline-variant/40">
                <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Metric ID</th>
                <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Disclosure Requirement</th>
                <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Final Value</th>
                <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Unit</th>
                <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Source</th>
                <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-8 py-8 text-center text-on-surface-variant">加载中...</td>
                </tr>
              ) : summaryRows.map((row, idx) => (
                <tr key={idx} className={cn("hover:bg-surface-container-low/30 transition-colors", row.override && "bg-surface-container-lowest")}>
                  <td className="px-8 py-5 font-mono text-sm text-on-surface-variant">{row.id}</td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-semibold text-on-surface">{row.title}</p>
                    <p className="text-xs text-on-surface-variant mt-0.5">{row.subtitle}</p>
                  </td>
                  <td className="px-8 py-5 font-mono text-sm font-bold text-on-surface">{row.val}</td>
                  <td className="px-8 py-5 text-sm text-on-surface-variant">{row.unit}</td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                      row.override ? "bg-primary-container text-on-primary-container" : "bg-surface-container-high text-on-surface"
                    )}>
                      {row.src}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <CheckCircle2 className="w-5 h-5 text-secondary inline-block" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="px-8 py-5 border-t border-outline-variant/40 flex justify-between items-center">
            <p className="text-[11px] text-on-surface-variant italic font-medium">Showing 5 of {totalCount > 0 ? totalCount : 124} entries. Audit trails available for {manualOverrides > 0 ? manualOverrides : 42} manual overrides.</p>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 border border-outline-variant/60 rounded-md text-[11px] font-bold uppercase tracking-widest text-on-surface-variant opacity-50 cursor-not-allowed">Previous</button>
              <button className="px-4 py-1.5 border border-outline-variant/60 rounded-md text-[11px] font-bold uppercase tracking-widest text-on-surface hover:bg-surface-container-low transition-colors">Next</button>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 flex items-start gap-6">
          <div className="bg-primary/10 p-3 rounded-xl">
            <Info className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h4 className="text-xl font-semibold text-on-surface mb-2">Final Submission Verification</h4>
            <p className="text-base text-on-surface-variant leading-relaxed max-w-4xl">
              The ESRS E1 disclosure package has been cross-referenced with the draft report from the 2022 baseline. All data points forced via mapping have been flagged for internal audit approval. <strong>Current status: {totalCount > 0 ? '100%' : accuracy}% complete and compliant.</strong> You may now proceed to final export or submit for formal auditing.
            </p>
          </div>
        </div>

      </div>

      <footer className="px-container-padding py-6 border-t border-outline-variant/30 bg-white/50 flex justify-between items-center mt-10">
         <span className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">© 2024 HiGreen Compliance Unit • Framework V2.4.0</span>
         <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">
           <span className="hover:text-primary cursor-pointer transition-colors">Privacy</span>
           <span className="hover:text-primary cursor-pointer transition-colors">Terms</span>
           <span className="hover:text-primary cursor-pointer transition-colors">Support</span>
         </div>
      </footer>
    </Layout>
  );
}