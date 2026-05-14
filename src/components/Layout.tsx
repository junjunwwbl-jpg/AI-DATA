import { ReactNode } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, FileEdit, FolderOpen, BarChart2, LineChart, 
  Plus, Settings, HelpCircle, Search, Bell, User, Leaf 
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: ReactNode;
  isReportView?: boolean;
}

export function Layout({ children, isReportView = false }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNewReport = () => {
    navigate('/');
  };

  const menuItems = [
    { name: isReportView ? 'Dashboard' : '控制面板', icon: LayoutDashboard, path: '/dashboard_placeholder' },
    { name: isReportView ? 'Data Entry' : '数据填报', icon: FileEdit, path: '/', activePaths: ['/', '/chat', '/dimensions', '/matching', '/manual-mapping'] },
    { name: isReportView ? 'My Projects' : '我的项目', icon: FolderOpen, path: '/projects' },
    { name: isReportView ? 'Report Generation' : '报告生成', icon: BarChart2, path: '/summary', activePaths: ['/summary'] },
    { name: isReportView ? 'ESG Metrics' : 'ESG 指标', icon: LineChart, path: '/metrics' },
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-[280px] bg-surface-container-lowest border-r border-outline-variant flex flex-col py-6 z-50">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Leaf className="w-8 h-8 text-primary" strokeWidth={2.5} />
            <h1 className="text-2xl font-bold text-primary tracking-tight">HiGreen</h1>
          </div>
          <p className="text-on-surface-variant text-xs uppercase tracking-widest opacity-60">
            {isReportView ? 'Compliance Unit' : 'CSRD Compliance Unit'}
          </p>
        </div>

        <nav className="flex-1 space-y-1 px-4">
          {menuItems.map((item) => {
            const isActive = item.activePaths?.includes(location.pathname) || item.path === location.pathname;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group text-sm font-medium",
                  isActive 
                    ? "bg-primary/10 text-primary border-l-4 border-primary font-semibold rounded-l-none" 
                    : "text-on-surface-variant hover:bg-surface-container-low"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "group-hover:text-primary")} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="px-4 mt-auto space-y-2">
          <button 
            onClick={handleNewReport}
            className="w-full bg-primary text-on-primary py-3 px-4 rounded-xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:shadow-lg hover:opacity-90 transition-all font-semibold"
          >
            <Plus className="w-5 h-5" />
            {isReportView ? 'New Report' : '新建报告'}
          </button>
          <div className="pt-4 space-y-1 border-t border-outline-variant">
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-low transition-colors rounded-lg group text-sm">
              <Settings className="w-5 h-5 group-hover:text-primary" />
              <span>{isReportView ? 'Settings' : '设置'}</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-low transition-colors rounded-lg group text-sm">
              <HelpCircle className="w-5 h-5 group-hover:text-primary" />
              <span>{isReportView ? 'Help Center' : '帮助中心'}</span>
            </a>
          </div>
        </div>
      </aside>

      {/* Top Header */}
      <header className="fixed top-0 right-0 w-[calc(100%-280px)] h-16 bg-white/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-6 z-40">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold text-on-surface md:text-primary tracking-tight">CSRD Reporter</span>
          <nav className="hidden lg:flex gap-6">
            <a href="#" className="text-on-surface-variant text-sm hover:text-primary transition-colors py-2 border-b-2 border-transparent focus:border-primary">
              {isReportView ? 'Compliance' : '合规性'}
            </a>
            <a href="#" className="text-primary text-sm transition-colors py-2 border-b-2 border-primary font-medium">
              {isReportView ? 'Frameworks' : '框架'}
            </a>
            <a href="#" className="text-on-surface-variant text-sm hover:text-primary transition-colors py-2 border-b-2 border-transparent">
              {isReportView ? 'Audit Log' : '审计日志'}
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder={isReportView ? "Search metrics..." : "搜索指标..."}
              className="bg-surface-container-low border border-outline-variant/60 rounded-full px-4 py-1.5 pl-10 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all w-64"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-surface-container-low transition-colors">
              <Bell className="w-5 h-5 text-on-surface-variant" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-2 border-l border-outline-variant">
              <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary shadow-sm overflow-hidden">
                <User className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pl-[280px] pt-16 min-h-screen relative">
        {children}
      </main>
    </div>
  );
}
