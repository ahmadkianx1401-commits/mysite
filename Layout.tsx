import { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { 
  Menu, X, BookOpen, Feather, History, FileWarning, 
  HelpCircle, Home, LogIn, LogOut, Shield, User,
  List, GraduationCap, Languages, Library, Clock,
  Sun, Moon, Monitor
} from 'lucide-react';

export default function Layout() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const { theme, setTheme, isDark } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'خانه', path: '/', icon: Home },
    { label: 'شاعران', path: '/poets', icon: Feather },
    { label: 'دستور زبان', path: '/grammar', icon: BookOpen },
    { label: 'آرایه‌های ادبی', path: '/literary-devices', icon: List },
    { label: 'کلمات فراموش شده', path: '/forgotten-words', icon: HelpCircle },
    { label: 'تاریخ', path: '/history', icon: History },
    { label: 'پرونده خیانت‌کاران', path: '/traitors', icon: FileWarning },
    { label: 'مرکز آزمون', path: '/exams', icon: GraduationCap },
    { label: 'واژه‌شناسی', path: '/etymology', icon: Languages },
    { label: 'معرفی کتاب', path: '/books', icon: Library },
    { label: 'خط زمان ادبی', path: '/literary-timeline', icon: Clock },
  ];

  return (
    <div className={`flex min-h-screen ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'}`}>
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 right-0 z-30 w-64 transform ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-xl transition-transform duration-300 lg:static lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className={`flex h-16 items-center justify-between px-4 border-b ${isDark ? 'border-gray-700' : ''}`}>
          <h1 className="text-xl font-black text-indigo-500">روزنامه دیواری</h1>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className={`p-4 border-b ${isDark ? 'bg-gray-700/50 border-gray-700' : 'bg-indigo-50'}`}>
          {user ? (
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${isDark ? 'bg-indigo-900 text-indigo-300' : 'bg-indigo-200 text-indigo-700'}`}>
                <User size={20} />
              </div>
              <div className="overflow-hidden">
                <p className="font-semibold truncate text-sm">{user.username}</p>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{isAdmin ? 'مدیر کل' : 'کاربر'}</p>
              </div>
            </div>
          ) : (
            <Link 
              to="/login"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 text-sm font-bold"
            >
              <LogIn size={18} />
              <span>ورود / ثبت نام</span>
            </Link>
          )}
        </div>

        <nav className="p-2 space-y-1 overflow-y-auto h-[calc(100vh-16rem)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
                  isActive 
                    ? isDark 
                      ? 'bg-indigo-900/50 text-indigo-300 font-bold' 
                      : 'bg-indigo-100 text-indigo-700 font-bold'
                    : isDark
                      ? 'text-gray-300 hover:bg-gray-700'
                      : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          
          {isAdmin && (
            <Link
              to="/admin"
              className={`mt-4 flex items-center gap-3 rounded-lg border-2 border-dashed px-4 py-3 font-bold ${
                isDark 
                  ? 'border-red-800 bg-red-900/30 text-red-400 hover:bg-red-900/50'
                  : 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
              }`}
            >
              <Shield size={20} />
              <span>پنل مدیریت</span>
            </Link>
          )}

          {user && (
            <button
              onClick={handleLogout}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 mt-4 font-bold ${
                isDark ? 'text-red-400 hover:bg-red-900/30' : 'text-red-600 hover:bg-red-50'
              }`}
            >
              <LogOut size={20} />
              <span>خروج از حساب</span>
            </button>
          )}
        </nav>

        {/* Theme Switcher */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 border-t ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
          <p className={`text-xs font-bold mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>🎨 تم سایت</p>
          <div className="flex gap-1">
            <button
              onClick={() => setTheme('light')}
              className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-bold transition-all ${
                theme === 'light' 
                  ? 'bg-yellow-400 text-yellow-900 shadow-md' 
                  : isDark 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Sun size={14} />
              <span>روز</span>
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-bold transition-all ${
                theme === 'dark' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : isDark 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Moon size={14} />
              <span>شب</span>
            </button>
            <button
              onClick={() => setTheme('system')}
              className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-bold transition-all ${
                theme === 'system' 
                  ? 'bg-green-500 text-white shadow-md' 
                  : isDark 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Monitor size={14} />
              <span>سیستم</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* Mobile Header */}
        <header className={`flex h-16 items-center justify-between px-4 shadow-sm lg:hidden z-10 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>
          <span className="font-black text-lg text-indigo-500">روزنامه دیواری</span>
          <div className="w-6" /> 
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
          <footer className={`text-center py-8 mt-12 border-t text-sm ${isDark ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-500'}`}>
            <p className={`font-bold mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>طراحی و توسعه: کیان حسینی نسب</p>
            <p>© تمامی حقوق محفوظ است | روزنامه دیواری دیجیتال</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
