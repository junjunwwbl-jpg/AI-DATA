import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Calendar, Globe, AlertCircle, Building2, CheckCircle2, UserCheck, Unlock, ChevronDown, Rocket, FileText } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState, useEffect } from 'react';
import { getReports, updateMapping, type Report, type FieldMapping } from '../lib/api';

export function ManualMapping() {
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

  const handleMappingUpdate = async (mappingId: string, targetField: string) => {
    try {
      await updateMapping(mappingId, { targetField, matchStatus: 'partial', confidence: 85 });
      if (report) {
        setReport({
          ...report,
          fieldMappings: report.fieldMappings.map(m =>
            m.id === mappingId ? { ...m, targetField, matchStatus: 'partial' } : m
          ),
        });
      }
    } catch (error) {
      console.error('Failed to update mapping:', error);
    }
  };

  const mappings = report?.fieldMappings || [];
  const unmappedCount = mappings.filter(m => m.matchStatus === 'unmapped').length;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'matched':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary text-[11px] font-bold tracking-wider">
          <CheckCircle2 className="w-3.5 h-3.5" /> 部分匹配
        </span>;
      case 'partial':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary text-[11px] font-bold tracking-wider">
          <CheckCircle2 className="w-3.5 h-3.5" /> 部分匹配
        </span>;
      case 'low_confidence':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold tracking-wider">
          <UserCheck className="w-3.5 h-3.5" /> 所属关联
        </span>;
      case 'unmapped':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-error/10 text-error text-[11px] font-bold tracking-wider">
          <AlertCircle className="w-3.5 h-3.5" /> 未匹配
        </span>;
      default:
        return null;
    }
  };

  const getIcon = (dataType: string | null, status: string) => {
    switch (dataType?.toLowerCase()) {
      case 'datetime': return Calendar;
      case 'string': return Globe;
      case 'float64': case 'decimal': return Building2;
      default: return FileText;
    }
  };

  return (
    <Layout>
      <div className="p-8 max-w-[1200px] mx-auto pb-32">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-on-surface">手动字段映射与强制匹配</h2>
          <p className="text-on-surface-variant text-sm mt-1">当 AI 无法自动识别时，请手动关联历史数据字段与当前结构字段。</p>
        </div>

        <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
          <div className="grid grid-cols-12 gap-4 bg-surface-container-low px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
            <div className="col-span-4">历史数据字段 (源)</div>
            <div className="col-span-2 text-center">匹配状态</div>
            <div className="col-span-4">目标填报字段</div>
            <div className="col-span-2 text-right">操作</div>
          </div>

          <div className="divide-y divide-outline-variant">
            {loading ? (
              <div className="px-6 py-8 text-center text-on-surface-variant">加载中...</div>
            ) : mappings.length > 0 ? mappings.map((mapping, index) => {
              const Icon = getIcon(mapping.dataType, mapping.matchStatus);
              const isHighlighted = mapping.matchStatus === 'low_confidence';
              const isError = mapping.matchStatus === 'unmapped';
              return (
                <div
                  key={mapping.id}
                  className={cn(
                    "grid grid-cols-12 gap-4 items-center px-6 py-5 transition-colors",
                    isHighlighted && "bg-primary/5 border-l-4 border-primary",
                    !isHighlighted && !isError && "hover:bg-surface-container-low"
                  )}
                >
                  <div className="col-span-4 flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded flex items-center justify-center",
                      isError ? "bg-error-container text-error" :
                      isHighlighted ? "bg-primary-container text-on-primary-container" :
                      "bg-surface-container-highest text-primary"
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={cn("text-sm font-semibold",
                        isError ? "text-error" : isHighlighted ? "text-primary" : "text-on-surface"
                      )}>{mapping.sourceField}</p>
                      <p className={cn("text-[10px] uppercase mt-0.5",
                        isError ? "text-error/70" : isHighlighted ? "text-primary/70" : "text-on-surface-variant"
                      )}>
                        {mapping.dataType || 'STRING'} ({mapping.targetField ? mapping.targetField.split('_')[0] : 'N/A'})
                      </p>
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-center">
                    {getStatusBadge(mapping.matchStatus)}
                  </div>
                  <div className="col-span-4">
                    <div className="relative">
                      <select
                        className={cn(
                          "w-full py-2 px-3 text-sm appearance-none focus:outline-none",
                          isError ? "bg-surface-container-low border border-error/50 rounded-lg focus:border-error" :
                          isHighlighted ? "bg-white border-2 border-primary rounded-lg font-medium text-primary" :
                          "bg-surface-container-low border border-outline-variant rounded-lg"
                        )}
                        value={mapping.targetField}
                        onChange={(e) => handleMappingUpdate(mapping.id, e.target.value)}
                      >
                        {isError && <option disabled selected>请选择目标字段...</option>}
                        <option>Reporting_Year</option>
                        <option>Geographic_Scope</option>
                        <option>Emission_Density</option>
                        <option>Legal_Entity_Name</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-end">
                    <button className={cn(
                      "p-2 rounded-full transition-colors",
                      isError ? "text-on-surface-variant opacity-50 cursor-not-allowed" :
                      "text-secondary/60 hover:text-secondary hover:bg-secondary/5"
                    )}>
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            }) : (
              <>
                <div className="grid grid-cols-12 gap-4 items-center px-6 py-5 hover:bg-surface-container-low transition-colors">
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-surface-container-highest flex items-center justify-center text-primary">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-on-surface">年份</p>
                      <p className="text-[10px] text-on-surface-variant uppercase mt-0.5">NUMBER (2023)</p>
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary text-[11px] font-bold tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 部分匹配
                    </span>
                  </div>
                  <div className="col-span-4">
                    <div className="relative">
                      <select className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-2 px-3 text-sm appearance-none focus:outline-none focus:border-primary">
                        <option>Reporting_Year</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-end">
                    <button className="text-secondary/60 hover:text-secondary p-2 rounded-full hover:bg-secondary/5 transition-colors">
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-12 gap-4 items-center px-6 py-5 bg-primary/5 border-l-4 border-primary">
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-primary-container flex items-center justify-center text-on-primary-container">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary">地域</p>
                      <p className="text-[10px] text-primary/70 uppercase mt-0.5">STRING (APAC)</p>
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold tracking-wider">
                      <UserCheck className="w-3.5 h-3.5" /> 所属关联
                    </span>
                  </div>
                  <div className="col-span-4">
                    <div className="relative">
                      <select className="w-full bg-white border-2 border-primary rounded-lg py-2 px-3 text-sm font-medium text-primary appearance-none focus:outline-none">
                        <option>地区 (Geographic_Scope)</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-end">
                    <button className="text-primary hover:text-primary-container p-2 rounded-full hover:bg-primary/5 transition-colors text-xs font-semibold flex items-center">
                      撤销关联
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-12 gap-4 items-center px-6 py-5 hover:bg-surface-container-low transition-colors">
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-error-container flex items-center justify-center text-error">
                      <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-error">碳强度</p>
                      <p className="text-[10px] text-error/70 uppercase mt-0.5">DECIMAL (45.2)</p>
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-error/10 text-error text-[11px] font-bold tracking-wider">
                      <AlertCircle className="w-3.5 h-3.5" /> 未匹配
                    </span>
                  </div>
                  <div className="col-span-4">
                    <div className="relative">
                      <select className="w-full bg-surface-container-low border border-error/50 rounded-lg py-2 px-3 text-sm appearance-none focus:outline-none focus:border-error">
                        <option disabled selected>请选择目标字段...</option>
                        <option>Emission_Density</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-end">
                    <button className="text-on-surface-variant opacity-50 p-2 cursor-not-allowed">
                      <Unlock className="w-5 h-5 text-error/50" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-12 gap-4 items-center px-6 py-5 hover:bg-surface-container-low transition-colors">
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-surface-container-highest flex items-center justify-center text-primary">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-on-surface">公司全称</p>
                      <p className="text-[10px] text-on-surface-variant uppercase mt-0.5">STRING</p>
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary text-[11px] font-bold tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 部分匹配
                    </span>
                  </div>
                  <div className="col-span-4">
                    <div className="relative">
                      <select className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-2 px-3 text-sm appearance-none focus:outline-none">
                        <option>Legal_Entity_Name</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-end">
                    <button className="text-secondary/60 hover:text-secondary p-2 rounded-full hover:bg-secondary/5 transition-colors">
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 right-0 w-[calc(100%-280px)] bg-white border-t border-outline-variant px-8 py-5 flex items-center justify-between shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-40">
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">映射状态</span>
          <span className="text-sm font-bold text-error mt-0.5">
            仍有 {unmappedCount > 0 ? unmappedCount : 1} 个字段未关联
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-6 py-2.5 bg-white border border-outline-variant text-on-surface text-sm font-semibold rounded-lg hover:bg-surface-container-low transition-colors">
            放弃更改
          </button>
          <button
            onClick={() => navigate('/summary')}
            className="px-8 py-2.5 bg-primary text-on-primary text-sm font-semibold rounded-lg shadow-sm hover:opacity-90 transition-all flex items-center gap-2"
          >
            <Rocket className="w-4 h-4" /> 强制应用匹配 (Force Apply)
          </button>
        </div>
      </div>
    </Layout>
  );
}