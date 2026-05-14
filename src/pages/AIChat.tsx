import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { X, User, Bot, CheckCircle2, Loader2, Circle, Send } from 'lucide-react';

export function AIChat() {
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Blurred background showing pseudo-dashboard */}
      <div className="absolute inset-0 bg-surface-container-low/40 pointer-events-none p-8 overflow-hidden z-0 blur-[2px]">
         <div className="max-w-4xl mx-auto opacity-40">
           <div className="h-20 bg-white rounded-lg mb-4"></div>
           <div className="h-64 bg-white rounded-lg"></div>
         </div>
      </div>

      {/* Modal Overlay */}
      <div className="fixed inset-0 bg-on-background/20 backdrop-blur-[2px] z-[60] flex items-center justify-center">
        {/* Chat Container */}
        <div className="bg-white w-[500px] rounded-xl shadow-2xl border border-outline-variant/50 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-primary px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <div className="absolute inset-0 bg-blue-300 rounded-full animate-ping opacity-50"></div>
              </div>
              <span className="text-white text-lg font-bold">AI 智能助手</span>
            </div>
            <button onClick={() => navigate('/')} className="text-white/80 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Content */}
          <div className="flex-1 p-6 space-y-6 min-h-[350px]">
            {/* User Message */}
            <div className="flex items-start gap-4 justify-end">
              <div className="bg-primary text-white rounded-l-xl rounded-tr-sm rounded-br-xl p-3 px-4 shadow-sm max-w-[85%]">
                <p className="text-sm leading-relaxed">找到历史数据并和当前数据表进行比对</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0 text-white shadow-sm">
                <User className="w-5 h-5" />
              </div>
            </div>

            {/* AI Response State */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-fixed-dim/50 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-xs text-primary font-bold uppercase tracking-widest">AI 正在思考...</span>
                </div>

                <div className="border border-outline-variant/30 rounded-r-xl rounded-tl-sm rounded-bl-xl p-4 shadow-sm bg-surface-container-lowest">
                  <div className="flex flex-col gap-4 relative ml-2">
                    <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-outline-variant/30"></div>
                    
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="bg-white rounded-full"><CheckCircle2 className="w-4 h-4 text-secondary" /></div>
                      <p className="text-sm text-on-surface-variant">正在识别意图：历史数据比对</p>
                    </div>
                    
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="bg-white rounded-full"><Loader2 className="w-4 h-4 text-primary animate-spin" /></div>
                      <p className="text-sm text-on-surface font-semibold">正在检索 ESRS E1 相关历史记录...</p>
                    </div>
                    
                    <div className="flex items-center gap-4 relative z-10 opacity-50">
                      <div className="bg-white rounded-full"><Circle className="w-4 h-4 text-outline" /></div>
                      <p className="text-sm text-on-surface-variant">正在分析当前表结构与历史字段映射关系...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Input */}
          <div className="p-5 bg-surface-container-low border-t border-outline-variant/50">
            <div className="flex items-center gap-3 bg-white border border-outline-variant rounded-full px-4 py-2 focus-within:border-primary transition-colors">
              <input 
                type="text" 
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-1 outline-none" 
                placeholder="输入您的问题..." 
                defaultValue="找到历史数据并和当前数据表进行比对"
              />
              <button 
                onClick={() => navigate('/dimensions')}
                className="bg-primary p-2 rounded-full text-white flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <Send className="w-4 h-4 -ml-0.5 mt-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
