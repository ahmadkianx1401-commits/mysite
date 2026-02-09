import { Link } from 'react-router-dom';
import { 
  BookOpen, Feather, History, FileWarning, 
  HelpCircle, GraduationCap, List, ArrowLeft 
} from 'lucide-react';
import { motion } from 'framer-motion';

const sections = [
  { title: 'شاعران', count: '۵۰۰۰+', icon: Feather, color: 'bg-emerald-500', path: '/poets', desc: 'گنجینه اشعار پارسی' },
  { title: 'دستور زبان', count: 'کامل', icon: BookOpen, color: 'bg-blue-500', path: '/grammar', desc: 'قواعد و نگارش' },
  { title: 'آرایه‌های ادبی', count: '۲۰,۰۰۰', icon: List, color: 'bg-violet-500', path: '/literary-devices', desc: 'صنایع ادبی و بلاغت' },
  { title: 'کلمات فراموش شده', count: '۲۱۰,۰۰۰', icon: HelpCircle, color: 'bg-amber-500', path: '/forgotten-words', desc: 'لغت‌نامه کهن' },
  { title: 'تاریخ', count: 'جامع', icon: History, color: 'bg-rose-500', path: '/history', desc: 'رویدادها و پادشاهان' },
  { title: 'پرونده خیانت‌کاران', count: 'محرمانه', icon: FileWarning, color: 'bg-slate-700', path: '/traitors', desc: 'چهره‌های منفی تاریخ' },
  { title: 'مرکز آزمون', count: 'آنلاین', icon: GraduationCap, color: 'bg-indigo-600', path: '/exams', desc: 'بانک سوال و تست' },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center space-y-6 py-12 bg-white rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
          سامانه جامع <span className="text-indigo-600">روزنامه دیواری</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto px-4 leading-relaxed">
          سفری به اعماق فرهنگ، ادب و تاریخ ایران زمین. 
          <br/>
          دسترسی به بزرگترین بانک اطلاعاتی شعر، لغت و مستندات تاریخی.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {sections.map((section, idx) => {
          const Icon = section.icon;
          return (
            <motion.div
              key={section.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link to={section.path} className="group block h-full">
                <div className="h-full overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className={`h-3 ${section.color}`} />
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-4 rounded-2xl ${section.color} bg-opacity-10 text-${section.color.split('-')[1]}-600`}>
                        <Icon size={32} className={section.color.replace('bg-', 'text-')} />
                      </div>
                      <span className="text-xs font-black px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                        {section.count}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black text-gray-800 mb-3 group-hover:text-indigo-600 transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-base text-gray-500 mb-6 leading-relaxed">
                      {section.desc}
                    </p>
                    <div className="flex items-center text-sm font-bold text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0">
                      ورود به بخش <ArrowLeft size={18} className="mr-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
