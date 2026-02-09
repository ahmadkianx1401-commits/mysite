import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { sampleExams } from '@/data/mockData';
import { Download, Upload, Plus, AlertTriangle, CheckCircle, Timer, FileText, X, GraduationCap, Save, Type, Bold, Italic, Underline, User } from 'lucide-react';
import { Link } from 'react-router-dom';

type Mode = 'list' | 'take-test' | 'upload' | 'create';

export default function ExamSystem() {
  const { user } = useAuth();
  const [mode, setMode] = useState<Mode>('list');
  const [activeExam, setActiveExam] = useState<any>(null);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b pb-6">
        <div>
          <h2 className="text-4xl font-black text-gray-800">مرکز آزمون و سنجش</h2>
          <p className="text-gray-500 mt-2">دانلود نمونه سوال، شرکت در آزمون آنلاین و طراحی تست</p>
        </div>
        <div className="flex gap-3">
          {mode !== 'list' && (
            <button 
              onClick={() => setMode('list')}
              className="px-4 py-2 rounded-xl text-sm font-bold bg-gray-100 text-gray-700 hover:bg-gray-200"
            >
              بازگشت به لیست
            </button>
          )}
          {mode === 'list' && (
            <>
              <button 
                onClick={() => setMode('upload')}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 flex items-center gap-2"
              >
                <Upload size={16} />
                آپلود فایل
              </button>
              <button 
                onClick={() => setMode('create')}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 flex items-center gap-2 shadow-lg shadow-indigo-200"
              >
                <Plus size={16} />
                طراحی آزمون جدید
              </button>
            </>
          )}
        </div>
      </div>

      {mode === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleExams.map(exam => (
            <div key={exam.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-xl text-gray-900 line-clamp-1">{exam.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-lg font-bold ${
                    exam.difficulty === 'سخت' ? 'text-red-600 bg-red-50' : 
                    exam.difficulty === 'متوسط' ? 'text-yellow-600 bg-yellow-50' : 'text-green-600 bg-green-50'
                  }`}>
                    {exam.difficulty}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                  <span>{exam.questions} سوال</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span>{exam.time} دقیقه</span>
                </div>
                <div className="text-sm text-gray-500 mb-4 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold">
                    {exam.author.charAt(0)}
                  </div>
                  طراح: {exam.author}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-100">
                <button className="flex items-center justify-center gap-2 bg-gray-50 text-gray-700 py-3 rounded-xl hover:bg-gray-100 transition-colors text-sm font-bold border border-gray-200">
                  <Download size={16} />
                  دانلود PDF
                </button>
                <button 
                  onClick={() => {
                    setActiveExam(exam);
                    setMode('take-test');
                  }}
                  className="flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition-colors text-sm font-bold shadow-md shadow-indigo-200"
                >
                  <CheckCircle size={16} />
                  شروع آزمون
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {mode === 'take-test' && activeExam && (
        <OnlineTestRunner exam={activeExam} onExit={() => setMode('list')} />
      )}

      {mode === 'upload' && (
        <UploadForm user={user} onCancel={() => setMode('list')} />
      )}

      {mode === 'create' && (
        <CreateExamForm user={user} onCancel={() => setMode('list')} />
      )}
    </div>
  );
}

// --- Sub-components for Exam System ---

function OnlineTestRunner({ exam, onExit }: { exam: any, onExit: () => void }) {
  const [cheatCount, setCheatCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(exam.time * 60); 
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && !finished) {
        setCheatCount(prev => prev + 1);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    
    const timer = setInterval(() => {
      if (!finished) {
        setTimeLeft(t => {
          if (t <= 1) {
            setFinished(true);
            return 0;
          }
          return t - 1;
        });
      }
    }, 1000);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearInterval(timer);
    };
  }, [finished]);

  const finishExam = () => {
    setFinished(true);
    setScore(Math.floor(Math.random() * 40) + 60); // Mock score 60-100
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? '0' : ''}${sec}`;
  };

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-12 rounded-3xl shadow-xl text-center space-y-8 animate-in fade-in zoom-in duration-300">
        <div className="inline-flex p-6 rounded-full bg-indigo-50 text-indigo-600 mb-4">
          <GraduationCap size={64} />
        </div>
        
        <div>
          <h2 className="text-4xl font-black text-gray-900 mb-2">نتیجه نهایی آزمون</h2>
          <p className="text-gray-500">{exam.title}</p>
        </div>
        
        <div className="flex justify-center items-end gap-2">
          <span className="text-8xl font-black text-indigo-600 tracking-tighter">{score}</span>
          <span className="text-2xl text-gray-400 font-bold mb-4">/۱۰۰</span>
        </div>
        
        {cheatCount > 0 ? (
          <div className="bg-red-50 text-red-700 p-6 rounded-2xl border border-red-200 text-right">
            <h4 className="font-bold flex items-center gap-2 text-lg mb-2">
              <AlertTriangle className="text-red-600" />
              گزارش تخلف
            </h4>
            <p>سیستم هوشمند ضد تقلب، {cheatCount} مورد خروج از صفحه آزمون را ثبت کرده است. این گزارش در پرونده شما درج شد.</p>
          </div>
        ) : (
          <div className="bg-green-50 text-green-700 p-6 rounded-2xl border border-green-200 text-right">
            <h4 className="font-bold flex items-center gap-2 text-lg mb-2">
              <CheckCircle className="text-green-600" />
              تایید اعتبار
            </h4>
            <p>هیچگونه تخلفی در طول آزمون ثبت نشد. آزمون معتبر است.</p>
          </div>
        )}

        <button 
          onClick={onExit}
          className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 text-lg shadow-lg shadow-indigo-200 transition-transform hover:scale-[1.02]"
        >
          بازگشت به صفحه اصلی آزمون‌ها
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
      <div className="bg-slate-900 text-white p-4 px-6 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <FileText className="text-slate-400" />
          <span className="font-bold text-lg">{exam.title}</span>
        </div>
        <div className="flex items-center gap-6">
          <div className={`flex items-center gap-2 font-mono text-xl font-bold ${timeLeft < 60 ? 'text-red-400 animate-pulse' : 'text-emerald-400'}`}>
            <Timer size={20} />
            {formatTime(timeLeft)}
          </div>
          <button onClick={onExit} className="bg-white/10 p-2 rounded-lg hover:bg-white/20 transition-colors">
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="p-8 md:p-12 space-y-12 max-w-4xl mx-auto">
        {cheatCount > 0 && (
          <div className="bg-red-50 border-r-4 border-red-500 p-4 text-red-700 flex items-center gap-2 animate-pulse rounded-lg">
            <AlertTriangle />
            <span className="font-bold">هشدار:</span>
            شما {cheatCount} بار صفحه آزمون را ترک کردید!
          </div>
        )}

        <div className="space-y-6">
          <div className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">۱</span>
            <h3 className="text-xl font-bold text-gray-800 leading-relaxed">بیت «توانا بود هر که دانا بود» سروده کدام شاعر پارسی‌گوی است و در چه قرنی می‌زیسته؟</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mr-12">
            {['فردوسی - قرن چهارم', 'سعدی - قرن هفتم', 'حافظ - قرن هشتم', 'مولانا - قرن هفتم'].map((opt, i) => (
              <label key={i} className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-100 hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer transition-all">
                <input type="radio" name="q1" className="w-5 h-5 text-indigo-600" />
                <span className="font-medium text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">۲</span>
            <h3 className="text-xl font-bold text-gray-800 leading-relaxed">کدام گزینه آرایه «تضاد» دارد؟</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mr-12">
            {['ز گریه مردم چشمم نشسته در خون است', 'بگفتا جان‌فروشی در ادب نیست', 'شب و روز در فکر دیدار توام', 'چو شیر ژیان به میدان رفت'].map((opt, i) => (
              <label key={i} className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-100 hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer transition-all">
                <input type="radio" name="q2" className="w-5 h-5 text-indigo-600" />
                <span className="font-medium text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-8 border-t">
          <button 
            onClick={finishExam}
            className="bg-emerald-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-transform hover:scale-105"
          >
            پایان آزمون و ثبت نمره
          </button>
        </div>
      </div>
    </div>
  );
}

function UploadForm({ user, onCancel }: { user: any, onCancel: () => void }) {
  if (!user) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-gray-200">
        <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
          <User size={32} />
        </div>
        <h3 className="text-2xl font-black text-gray-800 mb-4">دسترسی محدود</h3>
        <p className="text-gray-500 mb-6">برای آپلود فایل و مشارکت در بانک سوالات، لطفا وارد حساب خود شوید.</p>
        <div className="flex justify-center gap-4">
          <button onClick={onCancel} className="px-6 py-2 rounded-xl text-gray-600 hover:bg-gray-100 font-bold">بازگشت</button>
          <Link to="/login" className="px-6 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 font-bold">ورود به حساب</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
          <Upload size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-black text-gray-800">آپلود نمونه سوال جدید</h3>
          <p className="text-gray-500 text-sm">به اشتراک‌گذاری دانش با دیگران</p>
        </div>
      </div>

      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('فایل با موفقیت آپلود شد (این یک دمو است)'); onCancel(); }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">عنوان فایل</label>
            <input required type="text" placeholder="مثلا: نمونه سوالات خرداد ۱۴۰۲" className="w-full border-2 border-gray-100 rounded-xl p-3 focus:border-indigo-500 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">نام طراح</label>
            <input required type="text" defaultValue={user.username} className="w-full border-2 border-gray-100 rounded-xl p-3 bg-gray-50 text-gray-500" readOnly />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">زمان (دقیقه)</label>
            <input type="number" defaultValue={60} className="w-full border-2 border-gray-100 rounded-xl p-3 outline-none focus:border-indigo-500" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">تعداد سوالات</label>
            <input type="number" defaultValue={20} className="w-full border-2 border-gray-100 rounded-xl p-3 outline-none focus:border-indigo-500" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">سطح دشواری</label>
            <select className="w-full border-2 border-gray-100 rounded-xl p-3 outline-none focus:border-indigo-500 bg-white">
              <option>آسان</option>
              <option>متوسط</option>
              <option>سخت</option>
              <option>خیلی سخت</option>
            </select>
          </div>
        </div>

        <div className="border-3 border-dashed border-gray-200 rounded-2xl p-10 text-center bg-gray-50 hover:bg-indigo-50 hover:border-indigo-300 transition-colors cursor-pointer group">
          <Upload className="mx-auto text-gray-400 group-hover:text-indigo-500 mb-4 transition-colors" size={48} />
          <p className="font-bold text-gray-600 mb-1">فایل PDF خود را اینجا رها کنید</p>
          <p className="text-xs text-gray-400">یا برای انتخاب کلیک کنید (حداکثر ۱۰ مگابایت)</p>
          <input type="file" className="hidden" />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <button type="button" onClick={onCancel} className="px-8 py-3 rounded-xl bg-gray-100 font-bold text-gray-600 hover:bg-gray-200 transition-colors">انصراف</button>
          <button type="submit" className="px-8 py-3 rounded-xl bg-indigo-600 font-bold text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-colors">آپلود و انتشار</button>
        </div>
      </form>
    </div>
  );
}

function CreateExamForm({ user, onCancel }: { user: any, onCancel: () => void }) {
  if (!user) return <UploadForm user={user} onCancel={onCancel} />;

  return (
    <div className="bg-white rounded-3xl shadow-2xl flex flex-col h-[800px] overflow-hidden border border-gray-200">
      <div className="p-4 px-6 border-b flex justify-between items-center bg-gray-50">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-600 text-white rounded-lg">
            <Type size={20} />
          </div>
          <h3 className="font-black text-lg text-gray-800">طراح هوشمند سوال</h3>
        </div>
        <button onClick={onCancel} className="p-2 hover:bg-gray-200 rounded-full"><X size={20} className="text-gray-500" /></button>
      </div>

      <div className="flex-1 flex flex-col p-8 space-y-6 overflow-y-auto">
        <input type="text" placeholder="عنوان آزمون را وارد کنید..." className="text-3xl font-black border-b-2 border-gray-100 pb-2 outline-none focus:border-indigo-500 placeholder-gray-300" />
        
        {/* Rich Text Toolbar Mock */}
        <div className="flex flex-wrap gap-2 p-3 bg-gray-100 rounded-xl border border-gray-200 sticky top-0 z-10">
          <button className="p-2 hover:bg-white rounded-lg transition-colors"><Bold size={18} /></button>
          <button className="p-2 hover:bg-white rounded-lg transition-colors"><Italic size={18} /></button>
          <button className="p-2 hover:bg-white rounded-lg transition-colors"><Underline size={18} /></button>
          <div className="w-px bg-gray-300 mx-2 h-6 self-center" />
          <select className="bg-transparent text-sm font-bold outline-none cursor-pointer"><option>فونت وزیر</option><option>فونت نستعلیق</option><option>فونت تیتر</option></select>
          <div className="w-px bg-gray-300 mx-2 h-6 self-center" />
          <select className="bg-transparent text-sm font-bold outline-none cursor-pointer"><option>۱۴</option><option>۱۶</option><option>۱۸</option><option>۲۴</option></select>
        </div>

        <div className="flex-1 relative rounded-xl border-2 border-gray-100 p-4 min-h-[300px] focus-within:border-indigo-300 transition-colors">
          <textarea 
            className="w-full h-full resize-none outline-none font-sans text-lg leading-loose text-gray-700" 
            placeholder="سوالات خود را اینجا تایپ کنید. شما می‌توانید از ابزارهای بالا برای تغییر فونت استفاده کنید..."
          ></textarea>
        </div>

        <div className="grid grid-cols-3 gap-6">
           <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
             <label className="block text-xs font-bold text-gray-500 mb-2">زمان پاسخگویی</label>
             <input type="number" className="w-full bg-white border rounded-lg p-2 font-bold" defaultValue={45} />
           </div>
           <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
             <label className="block text-xs font-bold text-gray-500 mb-2">تعداد سوال</label>
             <input type="number" className="w-full bg-white border rounded-lg p-2 font-bold" defaultValue={10} />
           </div>
           <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
             <label className="block text-xs font-bold text-gray-500 mb-2">تاریخ آزمون</label>
             <input type="text" className="w-full bg-white border rounded-lg p-2 font-bold" placeholder="1403/..." />
           </div>
        </div>
      </div>

      <div className="p-6 border-t flex justify-between items-center bg-gray-50">
        <div className="text-sm text-gray-500 font-medium">وضعیت: پیش‌نویس (ذخیره نشده)</div>
        <div className="flex gap-3">
            <button className="px-6 py-2 rounded-xl text-gray-600 hover:bg-gray-200 font-bold transition-colors">پیش‌نمایش</button>
            <button className="px-6 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 font-bold flex items-center gap-2 shadow-lg shadow-indigo-200">
                <Save size={18} />
                ذخیره و انتشار
            </button>
        </div>
      </div>
    </div>
  );
}
