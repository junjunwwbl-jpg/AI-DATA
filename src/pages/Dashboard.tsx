import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Upload, Save, HelpCircle, Building2, MoreVertical, X, ArrowRight, Send, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getReports, updateMetric, type Report, type Metric } from '../lib/api';

export function Dashboard() {
  const navigate = useNavigate();
  const [chatOpen, setChatOpen] = useState(false);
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

  const handleMetricChange = async (metricId: string, value: string) => {
    const numValue = parseFloat(value.replace(/,/g, ''));
    if (!isNaN(numValue)) {
      await updateMetric(metricId, { value: numValue });
      if (report) {
        setReport({
          ...report,
          metrics: report.metrics.map(m =>
            m.id === metricId ? { ...m, value: numValue } : m
          ),
        });
      }
    }
  };

  const completedCount = report?.metrics.filter(m => m.status === 'verified').length || 0;
  const totalCount = report?.metrics.length || 0;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const flaggedCount = report?.metrics.filter(m => m.status === 'draft').length || 0;

  return (
    <Layout>
      <div className="p-8 max-w-7xl mx-auto flex-1">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-semibold text-on-surface">数据填报：环境披露</h2>
            <p className="text-on-surface-variant text-sm mt-1">
              {report ? `汇报周期: ${report.period} • 标准: ESRS E1-E5` : '汇报周期: Q3 FY2024 • 标准: ESRS E1-E5'}
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg text-sm font-medium text-on-surface-variant hover:bg-surface-container transition-colors">
              <Upload className="w-4 h-4" /> 批量导入
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-bold shadow-sm hover:opacity-90 transition-colors">
              <Save className="w-4 h-4" /> 保存进度
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 mb-8">
          <div className="col-span-4 bg-white border border-outline-variant rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-semibold text-on-surface-variant">填报完成进度</span>
              <HelpCircle className="w-4 h-4 text-outline cursor-help" />
            </div>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-3xl font-bold text-primary">{completionRate}%</span>
              <span className="text-secondary text-xs font-bold mb-1">+12% 环比上周</span>
            </div>
            <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
              <div className="bg-secondary h-full transition-all duration-500" style={{ width: `${completionRate}%` }}></div>
            </div>
          </div>

          <div className="col-span-4 bg-white border border-outline-variant rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-semibold text-on-surface-variant">{flaggedCount}项指标被标记</span>
              <HelpCircle className="w-4 h-4 text-outline cursor-help" />
            </div>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-3xl font-bold text-on-surface">{flaggedCount}</span>
              <span className="text-on-surface-variant text-xs mb-1">项指标被标记</span>
            </div>
            <div className="flex gap-2">
              <div className="px-2 py-1 bg-error-container text-on-error-container rounded text-[10px] font-bold">{Math.max(1, Math.floor(flaggedCount / 3))} 紧急</div>
              <div className="px-2 py-1 bg-surface-container-highest text-on-surface-variant rounded text-[10px] font-bold">{flaggedCount} 警告</div>
            </div>
          </div>

          <div className="col-span-4 bg-white border border-outline-variant rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-semibold text-on-surface-variant">汇报框架</span>
              <HelpCircle className="w-4 h-4 text-outline cursor-help" />
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center text-primary">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface">{report?.framework || 'ESRS / CSRD'}</p>
                <p className="text-xs text-on-surface-variant">欧盟标准</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-outline-variant rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-surface-container-highest rounded-lg text-sm font-bold text-on-surface shadow-sm">全部指标</button>
              <button className="px-4 py-1.5 hover:bg-surface-container-highest rounded-lg text-sm font-medium text-on-surface-variant transition-colors">环境</button>
              <button className="px-4 py-1.5 hover:bg-surface-container-highest rounded-lg text-sm font-medium text-on-surface-variant transition-colors">社会</button>
              <button className="px-4 py-1.5 hover:bg-surface-container-highest rounded-lg text-sm font-medium text-on-surface-variant transition-colors">治理</button>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 border border-outline-variant rounded-lg text-sm font-medium text-on-surface-variant">全部指标</button>
              <button className="px-3 py-1.5 border border-outline-variant rounded-lg text-sm font-medium text-on-surface-variant">环境</button>
            </div>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-outline-variant">
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant">指标 ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant">描述</th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant">单位</th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant">当前值</th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant">状态</th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-on-surface-variant">加载中...</td>
                </tr>
              ) : report?.metrics && report.metrics.length > 0 ? (
                report.metrics.map((metric) => (
                  <tr key={metric.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="px-6 py-4 font-mono text-primary font-semibold text-sm">{metric.code}</td>
                    <td className="px-6 py-4">
                      <p className="text-on-surface font-bold text-sm">{metric.name}</p>
                      <p className="text-xs text-on-surface-variant mt-1">汇报周期: Q3 FY2024</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-on-surface-variant">{metric.unit}</td>
                    <td className="px-6 py-4">
                      <input
                        type="text"
                        className="w-28 bg-white border border-outline-variant focus:border-primary rounded px-3 py-1.5 text-sm font-semibold text-right outline-none"
                        defaultValue={metric.value?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        onBlur={(e) => handleMetricChange(metric.id, e.target.value)}
                      />
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[11px] font-bold uppercase tracking-wider ${metric.status === 'verified' ? 'bg-secondary/10 text-secondary' : 'bg-tertiary/10 text-tertiary'}`}>
                        {metric.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-on-surface-variant hover:text-primary transition-colors"><MoreVertical className="w-5 h-5" /></button>
                    </td>
                  </tr>
                ))
              ) : (
                <>
                  <tr className="hover:bg-surface-container-low transition-colors">
                    <td className="px-6 py-4 font-mono text-primary font-semibold text-sm">ESRS-E1-01</td>
                    <td className="px-6 py-4">
                      <p className="text-on-surface font-bold text-sm">Direct GHG Emissions (Scope 1)</p>
                      <p className="text-xs text-on-surface-variant mt-1">汇报周期: Q3 FY2024</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-on-surface-variant">tCO2e</td>
                    <td className="px-6 py-4">
                      <input type="text" className="w-28 bg-white border border-outline-variant focus:border-primary rounded px-3 py-1.5 text-sm font-semibold text-right outline-none" defaultValue="4,250.00" />
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-secondary/10 text-secondary rounded text-[11px] font-bold uppercase tracking-wider">Verified</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-on-surface-variant hover:text-primary transition-colors"><MoreVertical className="w-5 h-5" /></button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low transition-colors">
                    <td className="px-6 py-4 font-mono text-primary font-semibold text-sm">ESRS-E1-02</td>
                    <td className="px-6 py-4">
                      <p className="text-on-surface font-bold text-sm">Indirect GHG Emissions (Scope 2)</p>
                      <p className="text-xs text-on-surface-variant mt-1">汇报周期: Q3 FY2024</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-on-surface-variant">tCO2e</td>
                    <td className="px-6 py-4">
                      <input type="text" className="w-28 bg-white border border-outline-variant focus:border-primary rounded px-3 py-1.5 text-sm font-semibold text-right outline-none" defaultValue="1,890.50" />
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-tertiary/10 text-tertiary rounded text-[11px] font-bold uppercase tracking-wider">Draft</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-on-surface-variant hover:text-primary transition-colors"><MoreVertical className="w-5 h-5" /></button>
                    </td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>

        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
          <AnimatePresence>
            {chatOpen && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                className="w-80 bg-white border-2 border-primary-container rounded-2xl shadow-2xl overflow-hidden"
              >
                <div className="bg-primary p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                    <span className="text-white text-sm font-bold tracking-tight">CSRD AI 分析助手</span>
                  </div>
                  <button onClick={() => setChatOpen(false)} className="text-white/80 hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-4 space-y-4">
                  <div className="bg-surface-container-low p-3 rounded-xl rounded-tl-none border border-outline-variant">
                    <p className="text-sm text-on-surface leading-relaxed">
                      你好，Alex。我已经分析了你当前输入的数据。基于 2023 年的审计结果，你的 **范围 1 排放** 似乎比预期低了 12%。是否需要交叉核对你的公用事业账单？
                    </p>
                  </div>
                  <div className="space-y-2">
                    <button className="w-full text-left p-3 text-sm border border-outline-variant rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center justify-between group">
                      <span className="font-medium">是的，执行校验</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                    <button className="w-full text-left p-3 text-sm border border-outline-variant rounded-xl hover:bg-surface-container-high transition-all flex items-center justify-between group">
                      <span className="font-medium">解释 E1 指标要求</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </div>
                  <div className="relative pt-2">
                    <input
                      type="text"
                      placeholder="询问披露相关问题..."
                      className="w-full bg-surface-container-low border-none focus:ring-1 focus:ring-primary rounded-xl px-4 py-2.5 text-sm pr-10 outline-none"
                    />
                    <button
                      onClick={() => navigate('/chat')}
                      className="absolute right-2 top-[14px] p-1.5 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform relative group"
          >
            <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-20"></div>
            <Zap className="w-6 h-6 z-10" />
            {!chatOpen && <div className="absolute right-[70px] bg-inverse-surface text-inverse-on-surface px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">发现 AI 见解</div>}
          </button>
        </div>
      </div>
    </Layout>
  );
}