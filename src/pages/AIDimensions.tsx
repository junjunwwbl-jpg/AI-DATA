import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { X, Calendar, CloudRain, Globe, Users, ArrowRight, Zap } from 'lucide-react';

export function AIDimensions() {
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Blurred background */}
      <div className="absolute inset-0 bg-surface-container-low/40 pointer-events-none p-8 overflow-hidden z-0 blur-[2px]">
         <div className="max-w-4xl mx-auto opacity-40">
           <div className="h-20 bg-white rounded-lg mb-4"></div>
           <div className="h-64 bg-white rounded-lg"></div>
         </div>
      </div>

      {/* Modal Overlay */}
      <div className="fixed inset-0 bg-on-background/20 backdrop-blur-[2px] z-[60] flex items-center justify-center">
        {/* Dimensions Container */}
        <div className="bg-white w-[540px] rounded-2xl shadow-xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-outline-variant/40 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <span className="text-lg font-bold text-on-surface">智能助手</span>
            </div>
            <button onClick={() => navigate('/')} className="text-on-surface-variant hover:text-on-surface transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-3 bg-surface-container-low px-4 py-2.5 rounded-full w-max">
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm font-medium text-on-surface-variant">正在分析您的请求...</span>
            </div>

            <div className="bg-primary/5 border border-primary/10 rounded-xl p-5">
              <p className="text-xs font-bold text-primary mb-2">HiGreen AI</p>
              <h3 className="text-base text-on-surface font-medium leading-relaxed">
                为了更精准地为您比对数据，请确认以下分析维度：
              </h3>
            </div>

            {/* Grid for parameters */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3 text-on-surface-variant">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-semibold">时间</span>
                </div>
                <select className="w-full bg-transparent border border-outline-variant/50 rounded-lg p-2 text-sm font-medium focus:outline-none focus:border-primary">
                  <option>2023 财年</option>
                  <option>2022 财年</option>
                </select>
              </div>

              <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3 text-on-surface-variant">
                  <CloudRain className="w-4 h-4" />
                  <span className="text-xs font-semibold">排放源</span>
                </div>
                <select className="w-full bg-transparent border border-outline-variant/50 rounded-lg p-2 text-sm font-medium focus:outline-none focus:border-primary">
                  <option>Scope 3 C4</option>
                  <option>Scope 1</option>
                </select>
              </div>

              <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3 text-on-surface-variant">
                  <Globe className="w-4 h-4" />
                  <span className="text-xs font-semibold">地域</span>
                </div>
                <select className="w-full bg-transparent border border-outline-variant/50 rounded-lg p-2 text-sm font-medium focus:outline-none focus:border-primary">
                  <option>欧洲地区</option>
                  <option>亚太地区</option>
                </select>
              </div>

              <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3 text-on-surface-variant">
                  <Users className="w-4 h-4" />
                  <span className="text-xs font-semibold">职能部门</span>
                </div>
                <select className="w-full bg-transparent border border-outline-variant/50 rounded-lg p-2 text-sm font-medium focus:outline-none focus:border-primary">
                  <option>供应链管理部</option>
                  <option>运营部</option>
                </select>
              </div>
            </div>
          </div>

          <div className="p-6 pt-2 pb-8 flex flex-col items-center">
            <button 
              onClick={() => navigate('/matching')}
              className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 hover:opacity-90 hover:shadow-lg transition-all"
            >
              确认并开始比对 <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-on-surface-variant mt-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
              AI 建议：以上维度基于您近期的 CSRD 报告偏好生成
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
