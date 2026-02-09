import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock, Phone, Chrome, ArrowLeft } from 'lucide-react';

export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(username, password);
    if (success) {
      navigate('/');
    } else {
      setError('نام کاربری یا رمز عبور اشتباه است.');
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
        <div className="text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-2">خوش آمدید</h2>
          <p className="text-gray-500">برای دسترسی به پنل کاربری وارد شوید</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="relative group">
              <User className="absolute right-4 top-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
              <input
                type="text"
                required
                placeholder="نام کاربری"
                className="w-full rounded-2xl border-2 border-gray-100 px-12 py-4 focus:border-indigo-500 outline-none transition-all font-bold text-gray-700 bg-gray-50 focus:bg-white"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="relative group">
              <Lock className="absolute right-4 top-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
              <input
                type="password"
                required
                placeholder="رمز عبور"
                className="w-full rounded-2xl border-2 border-gray-100 px-12 py-4 focus:border-indigo-500 outline-none transition-all font-bold text-gray-700 bg-gray-50 focus:bg-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center text-sm font-bold border border-red-100">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full flex justify-center rounded-2xl bg-indigo-600 px-4 py-4 text-lg font-bold text-white hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all shadow-lg shadow-indigo-200 hover:-translate-y-1"
          >
            ورود به سیستم
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
          <div className="relative flex justify-center text-sm"><span className="bg-white px-4 text-gray-500 font-medium">یا ورود با</span></div>
        </div>

        <button 
          onClick={() => alert('اتصال به گوگل (این ویژگی نیازمند کلید API واقعی فایربیس است که در پنل ادمین قابل تنظیم می‌باشد)')}
          className="w-full flex items-center justify-center gap-3 rounded-2xl border-2 border-gray-100 bg-white px-4 py-4 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors group"
        >
          <Chrome size={22} className="text-gray-500 group-hover:text-red-500 transition-colors" />
          حساب کاربری گوگل
        </button>

        <p className="text-center text-sm text-gray-600 mt-8">
          حساب کاربری ندارید؟{' '}
          <Link to="/register" className="font-bold text-indigo-600 hover:text-indigo-500 inline-flex items-center">
            ثبت نام کنید <ArrowLeft size={16} className="mr-1" />
          </Link>
        </p>
      </div>
    </div>
  );
}

export function Register() {
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await register(username, phone, password);
    if (success) {
      navigate('/');
    } else {
      setError('این نام کاربری قبلا ثبت شده است.');
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
        <div className="text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-2">ایجاد حساب</h2>
          <p className="text-gray-500">به جمع کاربران روزنامه دیواری بپیوندید</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="relative group">
              <User className="absolute right-4 top-4 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
              <input
                type="text"
                required
                placeholder="نام کاربری"
                className="w-full rounded-2xl border-2 border-gray-100 px-12 py-4 focus:border-emerald-500 outline-none transition-all font-bold text-gray-700 bg-gray-50 focus:bg-white"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="relative group">
              <Phone className="absolute right-4 top-4 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
              <input
                type="tel"
                required
                placeholder="شماره موبایل"
                className="w-full rounded-2xl border-2 border-gray-100 px-12 py-4 focus:border-emerald-500 outline-none transition-all font-bold text-gray-700 bg-gray-50 focus:bg-white"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="relative group">
              <Lock className="absolute right-4 top-4 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
              <input
                type="password"
                required
                placeholder="رمز عبور"
                className="w-full rounded-2xl border-2 border-gray-100 px-12 py-4 focus:border-emerald-500 outline-none transition-all font-bold text-gray-700 bg-gray-50 focus:bg-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center text-sm font-bold border border-red-100">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full flex justify-center rounded-2xl bg-emerald-600 px-4 py-4 text-lg font-bold text-white hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200 transition-all shadow-lg shadow-emerald-200 hover:-translate-y-1"
          >
            تکمیل ثبت نام
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-8">
          قبلا ثبت نام کرده‌اید؟{' '}
          <Link to="/login" className="font-bold text-indigo-600 hover:text-indigo-500 inline-flex items-center">
            وارد شوید
          </Link>
        </p>
      </div>
    </div>
  );
}
