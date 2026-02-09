import React from 'react';
import { X, Share2, Bookmark, ThumbsUp, ArrowLeft, MapPin, Calendar, BookOpen, Feather, Star } from 'lucide-react';

interface DetailViewProps {
  item: any;
  type: string;
  onClose: () => void;
  relatedItems: any[];
  onItemClick: (item: any) => void;
}

const DetailView: React.FC<DetailViewProps> = ({ item, type, onClose, relatedItems, onItemClick }) => {
  if (!item) return null;

  const getGradient = () => {
    switch(type) {
      case 'poet': return 'from-emerald-800 via-teal-900 to-cyan-900';
      case 'device': return 'from-violet-800 via-purple-900 to-indigo-900';
      case 'word': return 'from-amber-800 via-orange-900 to-red-900';
      case 'history': return 'from-rose-800 via-pink-900 to-red-900';
      case 'traitor': return 'from-gray-800 via-slate-900 to-zinc-900';
      default: return 'from-blue-800 via-indigo-900 to-purple-900';
    }
  };

  const getTypeLabel = () => {
    switch(type) {
      case 'poet': return '🖊️ شاعر';
      case 'device': return '🎭 آرایه ادبی';
      case 'word': return '📖 واژه مهجور';
      case 'history': return '🏛️ دوره تاریخی';
      case 'traitor': return '⚠️ پرونده';
      default: return '📄 مورد';
    }
  };

  const title = item.name || item.title || item.word || item.era || item.dynasty || 'بدون عنوان';

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={onClose}>
      <div className="min-h-screen flex items-start justify-center p-4 md:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="bg-white w-full max-w-5xl rounded-[2rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-500 my-8">
          
          {/* === HERO BANNER === */}
          <div className={`relative bg-gradient-to-br ${getGradient()} text-white overflow-hidden`}>
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'url("https://www.transparenttextures.com/patterns/arabesque.png")'}}></div>
            <div className="absolute -left-40 -bottom-40 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -right-40 -top-40 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
            
            {/* Close Button */}
            <button onClick={onClose} className="absolute top-6 left-6 z-20 bg-white/20 hover:bg-white/40 p-3 rounded-full transition-all backdrop-blur-sm">
              <X size={24} />
            </button>

            <div className="relative z-10 p-10 md:p-16 pb-20">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-white/20 backdrop-blur-sm text-sm font-bold px-4 py-2 rounded-full">{getTypeLabel()}</span>
                {item.era && <span className="bg-white/10 text-sm px-4 py-2 rounded-full">{item.era}</span>}
                {item.style && <span className="bg-white/10 text-sm px-4 py-2 rounded-full">📚 {item.style}</span>}
                {item.difficulty && <span className="bg-white/10 text-sm px-4 py-2 rounded-full">{item.difficulty}</span>}
              </div>
              
              <h1 className="text-4xl md:text-7xl font-black mb-4 leading-tight drop-shadow-lg">{title}</h1>
              
              {item.excerpt && (
                <div className="mt-6 max-w-3xl">
                  <p className="text-white/80 text-xl md:text-2xl italic leading-relaxed border-r-4 border-white/30 pr-6">
                    « {item.excerpt} »
                  </p>
                </div>
              )}

              {item.meaning && (
                <p className="text-white/80 text-xl mt-4">معنی: <strong className="text-white">{item.meaning}</strong></p>
              )}
            </div>

            {/* Wave Divider */}
            <div className="absolute bottom-0 w-full">
              <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16">
                <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" fill="white"></path>
              </svg>
            </div>
          </div>

          {/* === MAIN CONTENT === */}
          <div className="p-8 md:p-12 -mt-4">
            
            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {item.birth && (
                <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                  <Calendar size={20} className="mx-auto text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500 block">تولد</span>
                  <span className="font-bold text-gray-800">{item.birth}</span>
                </div>
              )}
              {item.death && (
                <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                  <Calendar size={20} className="mx-auto text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500 block">وفات</span>
                  <span className="font-bold text-gray-800">{item.death}</span>
                </div>
              )}
              {item.city && (
                <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                  <MapPin size={20} className="mx-auto text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500 block">محل زندگی</span>
                  <span className="font-bold text-gray-800">{item.city}</span>
                </div>
              )}
              {item.capital && (
                <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                  <MapPin size={20} className="mx-auto text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500 block">پایتخت</span>
                  <span className="font-bold text-gray-800">{item.capital}</span>
                </div>
              )}
              {item.period && (
                <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                  <Calendar size={20} className="mx-auto text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500 block">دوره زمانی</span>
                  <span className="font-bold text-gray-800">{item.period}</span>
                </div>
              )}
              {item.dates && (
                <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                  <Calendar size={20} className="mx-auto text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500 block">بازه زمانی</span>
                  <span className="font-bold text-gray-800">{item.dates}</span>
                </div>
              )}
              {item.root && (
                <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                  <BookOpen size={20} className="mx-auto text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500 block">ریشه</span>
                  <span className="font-bold text-gray-800">{item.root}</span>
                </div>
              )}
              {item.pronunciation && (
                <div className="bg-gray-50 p-4 rounded-2xl text-center border border-gray-100">
                  <span className="text-xl block mb-1">🔊</span>
                  <span className="text-xs text-gray-500 block">تلفظ</span>
                  <span className="font-bold text-gray-800 font-mono">/{item.pronunciation}/</span>
                </div>
              )}
              {item.modernEquivalent && (
                <div className="bg-emerald-50 p-4 rounded-2xl text-center border border-emerald-100">
                  <span className="text-xl block mb-1">↔️</span>
                  <span className="text-xs text-emerald-600 block">معادل امروزی</span>
                  <span className="font-bold text-emerald-800">{item.modernEquivalent}</span>
                </div>
              )}
            </div>

            {/* Social Actions */}
            <div className="flex gap-3 mb-10 border-b pb-6">
              <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl text-sm font-bold transition-colors"><Share2 size={16} /> اشتراک‌گذاری</button>
              <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl text-sm font-bold transition-colors"><Bookmark size={16} /> نشانک</button>
              <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl text-sm font-bold transition-colors"><ThumbsUp size={16} /> پسندیدم</button>
            </div>

            {/* Main Content Grid */}
            <div className="grid md:grid-cols-3 gap-10">
              <div className="md:col-span-2 space-y-10">

                {/* Biography / Description */}
                {(item.bio || item.description || item.details) && (
                  <section>
                    <h2 className="text-2xl font-black text-gray-800 mb-4 flex items-center gap-3 border-r-4 border-indigo-500 pr-4">
                      <Feather size={24} className="text-indigo-500" />
                      {type === 'poet' ? 'زندگینامه کامل' : type === 'history' ? 'شرح تاریخی' : 'توضیحات کامل'}
                    </h2>
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                      <p className="text-gray-700 text-lg leading-[2.5] text-justify whitespace-pre-line">
                        {item.bio || item.description || item.details}
                      </p>
                    </div>
                  </section>
                )}

                {/* Definition (for devices) */}
                {item.definition && (
                  <section>
                    <h2 className="text-2xl font-black text-gray-800 mb-4 flex items-center gap-3 border-r-4 border-purple-500 pr-4">
                      <BookOpen size={24} className="text-purple-500" />
                      تعریف علمی
                    </h2>
                    <div className="bg-purple-50 p-8 rounded-2xl border border-purple-100">
                      <p className="text-purple-900 text-lg leading-[2.5]">{item.definition}</p>
                    </div>
                  </section>
                )}

                {/* Elements (for devices) */}
                {item.elements && item.elements.length > 0 && (
                  <section>
                    <h2 className="text-xl font-black text-gray-800 mb-4">ارکان و عناصر</h2>
                    <div className="flex flex-wrap gap-3">
                      {item.elements.map((el: string, i: number) => (
                        <span key={i} className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-xl font-bold text-sm">{el}</span>
                      ))}
                    </div>
                  </section>
                )}

                {/* Poems Section */}
                {item.poems && item.poems.length > 0 && (
                  <section>
                    <h2 className="text-2xl font-black text-gray-800 mb-4 flex items-center gap-3 border-r-4 border-emerald-500 pr-4">
                      <Star size={24} className="text-emerald-500" />
                      اشعار برگزیده
                    </h2>
                    <div className="space-y-4">
                      {item.poems.map((poem: string, i: number) => (
                        <div key={i} className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl border-r-4 border-emerald-400">
                          <p className="text-gray-800 text-lg leading-[2.5] text-center italic">« {poem} »</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Example (for devices / words) */}
                {item.example && (
                  <section>
                    <h2 className="text-xl font-black text-gray-800 mb-4">📜 نمونه و شاهد</h2>
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl border border-amber-200 text-center">
                      <p className="text-2xl text-gray-800 leading-[2.5] italic font-serif">« {item.example} »</p>
                      {item.poet && <p className="text-amber-700 font-bold mt-4">— {item.poet}</p>}
                    </div>
                  </section>
                )}

                {/* Kings / Rulers (for history) - Now with full bios */}
{item.rulers && item.rulers.length > 0 && (
<section>
<h2 className="text-2xl font-black text-gray-800 mb-4 flex items-center gap-3 border-r-4 border-yellow-500 pr-4">
👑 فرمانروایان این دوره
</h2>
<div className="space-y-4">
{item.rulers.map((ruler: any, i: number) => (
<details key={i} className="bg-yellow-50 border border-yellow-200 rounded-2xl overflow-hidden group">
<summary className="p-5 cursor-pointer hover:bg-yellow-100 transition-colors flex items-center justify-between">
<div className="flex items-center gap-4">
<span className="text-3xl">👑</span>
<div>
<span className="font-black text-gray-800 text-lg block">{ruler.name}</span>
<span className="text-xs text-yellow-700 font-bold">{ruler.reign}</span>
</div>
</div>
<span className="text-yellow-600 text-sm font-bold group-open:hidden">کلیک برای جزئیات ←</span>
</summary>
<div className="p-5 border-t border-yellow-200 bg-white">
<p className="text-gray-700 leading-[2.5] text-justify">{ruler.bio}</p>
</div>
</details>
))}
</div>
</section>
)}

{/* Old kings array (simple list) */}
{item.kings && item.kings.length > 0 && !item.rulers && (
<section>
<h2 className="text-2xl font-black text-gray-800 mb-4">👑 فرمانروایان</h2>
<div className="grid grid-cols-2 md:grid-cols-3 gap-3">
{item.kings.map((king: string, i: number) => (
<div key={i} className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl text-center">
<span className="text-2xl block mb-1">👑</span>
<span className="font-bold text-gray-800 text-sm">{king}</span>
</div>
))}
</div>
</section>
)}

                {/* Ruler (for history from mockData) */}
                {item.ruler && !item.kings && (
                  <section>
                    <h2 className="text-xl font-black text-gray-800 mb-4">👑 فرمانروای شاخص</h2>
                    <p className="bg-yellow-50 p-6 rounded-2xl border border-yellow-200 font-bold text-gray-800">{item.ruler}</p>
                  </section>
                )}

                {/* Treason Details */}
                {item.treasonType && (
                  <section>
                    <h2 className="text-2xl font-black text-red-800 mb-4">⚠️ شرح اقدامات خائنانه</h2>
                    <div className="bg-red-50 p-8 rounded-2xl border border-red-200">
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div><span className="text-xs text-red-500 font-bold block">نوع خیانت</span><span className="font-bold text-red-900">{item.treasonType}</span></div>
                        <div><span className="text-xs text-red-500 font-bold block">سطح اعتبار</span><span className="font-bold text-red-900">{item.evidenceLevel}</span></div>
                        {item.victims && <div><span className="text-xs text-red-500 font-bold block">قربانیان</span><span className="font-bold text-red-900">{item.victims}</span></div>}
                        {item.status && <div><span className="text-xs text-red-500 font-bold block">وضعیت</span><span className="font-bold text-red-900">{item.status}</span></div>}
                      </div>
                      <p className="text-red-900 leading-[2.5]">{item.details}</p>
                    </div>
                  </section>
                )}
              </div>

              {/* === SIDEBAR === */}
              <div className="space-y-8">
                {/* Works */}
                {item.works && (
                  <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                    <h3 className="font-black text-indigo-900 mb-4 flex items-center gap-2">
                      <BookOpen size={18} /> آثار برجسته
                    </h3>
                    <ul className="space-y-2">
                      {(Array.isArray(item.works) ? item.works : [item.works]).map((work: string, i: number) => (
                        <li key={i} className="flex items-center gap-2 text-indigo-800 text-sm font-medium">
                          <span className="w-2 h-2 bg-indigo-400 rounded-full flex-shrink-0"></span>
                          {work}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Innovation */}
                {item.innovation && (
                  <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <h3 className="font-black text-blue-900 mb-3">💡 نوآوری‌ها</h3>
                    <p className="text-blue-800 text-sm leading-relaxed">{item.innovation}</p>
                  </div>
                )}

                {/* Style */}
                {(item.style || item.artStyle) && (
                  <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
                    <h3 className="font-black text-purple-900 mb-3">🎨 سبک هنری</h3>
                    <p className="text-purple-800 text-sm">{item.style || item.artStyle}</p>
                  </div>
                )}

                {/* Origin (for devices) */}
                {item.origin && (
                  <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                    <h3 className="font-black text-amber-900 mb-3">📜 تاریخچه پیدایش</h3>
                    <p className="text-amber-800 text-sm">{item.origin}</p>
                  </div>
                )}

                {/* Category */}
                {item.category && (
                  <div className="bg-gray-50 p-6 rounded-2xl border">
                    <h3 className="font-black text-gray-800 mb-3">🏷️ دسته‌بندی</h3>
                    <span className="bg-white px-4 py-2 rounded-xl shadow-sm font-bold text-gray-700 inline-block">{item.category}</span>
                  </div>
                )}

                {/* Grammar-specific */}
                {item.rules && (
                  <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                    <h3 className="font-black text-emerald-900 mb-3">📏 قواعد</h3>
                    <p className="text-emerald-800 text-sm leading-relaxed">{item.rules}</p>
                  </div>
                )}
                {item.commonErrors && (
                  <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100">
                    <h3 className="font-black text-rose-900 mb-3">❌ خطاهای رایج</h3>
                    <p className="text-rose-800 text-sm">{item.commonErrors}</p>
                  </div>
                )}
                {item.examples && Array.isArray(item.examples) && (
                  <div className="bg-gray-50 p-6 rounded-2xl border">
                    <h3 className="font-black text-gray-800 mb-3">📝 مثال‌ها</h3>
                    <ul className="space-y-2">
                      {item.examples.map((ex: string, i: number) => (
                        <li key={i} className="text-gray-700 text-sm bg-white p-3 rounded-xl shadow-sm">{ex}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* === SUGGESTIONS === */}
            {relatedItems.length > 0 && (
              <section className="mt-16 pt-10 border-t-2 border-gray-100">
                <h2 className="text-2xl font-black text-gray-800 mb-8 flex items-center gap-3">
                  <ArrowLeft size={24} className="text-indigo-500" />
                  پیشنهادهای مرتبط
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {relatedItems.slice(0, 8).map((relItem, idx) => (
                    <div 
                      key={idx} 
                      onClick={(e) => { e.stopPropagation(); onItemClick(relItem); }}
                      className="bg-white border-2 border-gray-100 rounded-2xl p-6 cursor-pointer hover:shadow-xl transition-all hover:-translate-y-2 group"
                    >
                      <div className={`h-2 w-12 rounded-full mb-4 bg-gradient-to-r ${getGradient()} group-hover:w-full transition-all`}></div>
                      <h4 className="font-black text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                        {relItem.name || relItem.title || relItem.word || relItem.era || relItem.dynasty}
                      </h4>
                      <p className="text-sm text-gray-500 line-clamp-2">{relItem.era || relItem.meaning || relItem.dates || relItem.category || relItem.period}</p>
                      {relItem.excerpt && <p className="text-xs text-gray-400 mt-2 italic line-clamp-1">« {relItem.excerpt} »</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;
