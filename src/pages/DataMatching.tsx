import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { FileText, CheckCircle2, AlertCircle, AlertTriangle, Building2, Calendar, HelpCircle, Info, Globe } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState, useEffect } from 'react';
import { getReports, type Report } from '../lib/api';

export function DataMatching() {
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

  const mappings = report?.fieldMappings || [];
  const matchedCount = mappings.filter(m => m.matchStatus === 'matched' || m.matchStatus === 'partial').length;
  const totalMappings = mappings.length;
  const accuracy = totalMappings > 0 ? Math.round((matchedCount / totalMappings) * 100) : 0;
  const unmatchedCount = mappings.filter(m => m.matchStatus === 'unmapped' || m.matchStatus === 'low_confidence').length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'matched': return <CheckCircle2 className="w-5 h-5 text-secondary" />;
      case 'partial': return <CheckCircle2 className="w-5 h-5 text-secondary" />;
      case 'low_confidence': return <AlertCircle className="w-5 h-5 text-error" />;
      case 'unmapped': return <AlertTriangle className="w-5 h-5 text-error" />;
      default: return <AlertCircle className="w-5 h-5 text-outline" />;
    }
  };

  const getIcon = (dataType: string | null) => {
    switch (dataType?.toLowerCase()) {
      case 'datetime': return Calendar;
      case 'string': return Globe;
      case 'float64': case 'decimal': return Building2;
      default: return FileText;
    }
  };

  const getConfidenceLabel = (status: string, confidence: number) => {
    if (status === 'matched' && confidence === 100) return '100% MATCH';
    if (confidence >= 80) return `${confidence}% MATCH`;
    if (status === 'low_confidence') return '低置信度';
    if (status === 'unmapped') return '未映射';
    return `${confidence}% MATCH`;
  };

  const getConfidenceClass = (status: string, confidence: number) => {
    if (status === 'matched' || (status === 'partial' && confidence >= 80)) return 'bg-secondary/10 text-secondary';
    if (status === 'low_confidence') return 'bg-orange-100 text-orange-700';
    if (status === 'unmapped') return 'bg-red-100 text-red-700';
    return 'bg-secondary/10 text-secondary';
  };

  return (
    <Layout>
      <div className="p-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
            Data Matching Phase
          </div>
          <h2 className="text-2xl font-semibold text-on-surface">数据匹配与对账</h2>
          <p className="text-on-surface-variant text-sm mt-1">查看导入数据集与内部 CSRD 框架之间的字段映射。</p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 bg-white rounded-xl border border-outline-variant p-6 shadow-sm overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">匹配强度</span>
                  <span className="text-xl font-bold text-primary mt-1">{accuracy}% 精确度</span>
                </div>
                <div className="h-10 w-[1px] bg-outline-variant"></div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">字段</span>
                  <span className="text-xl font-bold mt-1">{matchedCount} / {totalMappings} 已匹配</span>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-primary/5 px-3 py-1.5 rounded-full border border-primary/20">
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></div>
                <span className="text-xs font-bold text-primary">AI 助手激活中</span>
              </div>
            </div>

            <div className="grid grid-cols-11 gap-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-4 px-4">
              <div className="col-span-4">选择的数据 (源)</div>
              <div className="col-span-1 text-center">状态</div>
              <div className="col-span-4">当前表 (框架)</div>
              <div className="col-span-2 text-right">置信度</div>
            </div>

            <div className="space-y-3">
              {loading ? (
                <div className="text-center py-8 text-on-surface-variant">加载中...</div>
              ) : mappings.length > 0 ? mappings.map((mapping) => {
                const Icon = getIcon(mapping.dataType);
                const isError = mapping.matchStatus === 'unmapped' || mapping.matchStatus === 'low_confidence';
                return (
                  <div
                    key={mapping.id}
                    className={cn(
                      "grid grid-cols-11 gap-4 items-center rounded-lg px-4 py-3 transition-colors",
                      isError ? "bg-error-container/30 border border-error/50" : "bg-surface-container-lowest border border-transparent hover:bg-surface-container-low"
                    )}
                  >
                    <div className="col-span-4 flex items-center gap-3">
                      <div className={cn("w-8 h-8 rounded flex items-center justify-center", isError ? "bg-error/10" : "bg-surface-container-highest")}>
                        <Icon className={cn("w-4 h-4", isError ? "text-error" : "text-primary")} />
                      </div>
                      <div>
                        <p className={cn("text-sm font-semibold", isError ? "text-error" : "text-on-surface")}>{mapping.sourceField}</p>
                        <p className={cn("text-[10px] uppercase mt-0.5", isError ? "text-error" : "text-on-surface-variant")}>{mapping.dataType || 'STRING'}</p>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      {getStatusIcon(mapping.matchStatus)}
                    </div>
                    <div className={cn("col-span-4 text-sm", isError ? "text-on-surface-variant italic" : "text-on-surface")}>
                      {mapping.targetField || '目标位置缺少字段'}
                    </div>
                    <div className="col-span-2 text-right">
                      <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold tracking-wider", getConfidenceClass(mapping.matchStatus, mapping.confidence))}>
                        {getConfidenceLabel(mapping.matchStatus, mapping.confidence)}
                      </span>
                    </div>
                  </div>
                );
              }) : (
                <>
                  <div className="grid grid-cols-11 gap-4 items-center bg-surface-container-lowest border border-transparent rounded-lg px-4 py-3 hover:bg-surface-container-low transition-colors">
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-on-surface">汇报年份</p>
                        <p className="text-[10px] text-on-surface-variant uppercase mt-0.5">FLOAT64</p>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                    </div>
                    <div className="col-span-4 text-sm text-on-surface">Fiscal_Year_Period</div>
                    <div className="col-span-2 text-right">
                      <span className="px-2 py-0.5 bg-secondary/10 text-secondary rounded text-[10px] font-bold tracking-wider">100% MATCH</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-11 gap-4 items-center bg-error-container/30 border border-error/50 rounded-lg px-4 py-3 relative">
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-error/10 flex items-center justify-center">
                        <AlertCircle className="w-4 h-4 text-error" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-error">碳强度</p>
                        <p className="text-[10px] text-error mt-0.5 uppercase">DECIMAL</p>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <AlertCircle className="w-5 h-5 text-error" />
                    </div>
                    <div className="col-span-4 text-sm text-on-surface-variant">Emission Density</div>
                    <div className="col-span-2 text-right">
                      <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-[10px] font-bold tracking-wider">低置信度</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-11 gap-4 items-center bg-surface-container-lowest border border-transparent rounded-lg px-4 py-3 hover:bg-surface-container-low transition-colors">
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center">
                        <Building2 className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-on-surface">法人实体名称</p>
                        <p className="text-[10px] text-on-surface-variant uppercase mt-0.5">STRING</p>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                    </div>
                    <div className="col-span-4 text-sm text-on-surface">Subsidiary_ID</div>
                    <div className="col-span-2 text-right">
                      <span className="px-2 py-0.5 bg-secondary/10 text-secondary rounded text-[10px] font-bold tracking-wider">94% MATCH</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-11 gap-4 items-center bg-error-container/30 border border-error/50 rounded-lg px-4 py-3 relative">
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-error/10 flex items-center justify-center">
                        <Globe className="w-4 h-4 text-error" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-error">地理范围</p>
                        <p className="text-[10px] text-error mt-0.5 uppercase">STRING</p>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <AlertTriangle className="w-5 h-5 text-error" />
                    </div>
                    <div className="col-span-4 text-sm text-on-surface-variant italic">目标位置缺少字段</div>
                    <div className="col-span-2 text-right">
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-[10px] font-bold tracking-wider">未映射</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-11 gap-4 items-center bg-surface-container-lowest border border-transparent rounded-lg px-4 py-3 hover:bg-surface-container-low transition-colors">
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-on-surface">数据时间戳</p>
                        <p className="text-[10px] text-on-surface-variant uppercase mt-0.5">DATETIME</p>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                    </div>
                    <div className="col-span-4 text-sm text-on-surface">Collection_Date</div>
                    <div className="col-span-2 text-right">
                      <span className="px-2 py-0.5 bg-secondary/10 text-secondary rounded text-[10px] font-bold tracking-wider">100% MATCH</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 hidden">
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 mt-6">
          <div className="col-span-12 md:col-span-4 bg-primary-fixed text-on-primary-fixed rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-lg mb-2">Matching Protocol</h3>
              <p className="text-sm opacity-90 leading-relaxed">
                Our AI identifies semantic similarities between your field names and the CSRD EFRAG framework standards. If labels differ by more than 40% in semantic meaning, a manual check is required.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Info className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">Need help? Consult docs.</span>
            </div>
          </div>

          <div className="col-span-12 md:col-span-8 bg-surface-container-highest rounded-xl p-6 flex items-center justify-between">
            <div>
              <p className="font-bold text-error">检测到不匹配项</p>
              <p className="text-sm text-on-surface-variant mt-1">
                在最终提交前，有 {unmatchedCount > 0 ? unmatchedCount : 2} 个字段需要手动核对。
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/manual-mapping')}
                className="px-6 py-2.5 bg-white border border-outline text-on-surface text-sm font-semibold rounded-lg hover:bg-surface-container-low transition-colors"
              >
                修复不匹配
              </button>
              <button
                onClick={() => navigate('/manual-mapping')}
                className="px-8 py-2.5 bg-primary text-on-primary text-sm font-semibold rounded-lg shadow-sm hover:opacity-90 transition-opacity"
              >
                强制应用
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}