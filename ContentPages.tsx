import { useState, useMemo } from 'react';
import { useData } from '@/context/DataContext';
import { Search, ChevronDown, ChevronUp, User, MapPin, Skull, AlertTriangle, Fingerprint, BookOpen, History as HistoryIcon, Filter, X, SortAsc, Sparkles, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DetailView from '@/components/DetailView';

// ============== ADVANCED SEARCH COMPONENT ==============
interface FilterOption {
  id: string;
  label: string;
  options: string[];
}

interface SearchConfig {
  title: string;
  subtitle: string;
  placeholder: string;
  searchFields: string[];
  filterOptions: FilterOption[];
  sortOptions: { id: string; label: string }[];
}

function useAdvancedSearch<T>(data: T[], config: SearchConfig) {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Deep search in all fields
  const deepSearch = (obj: any, searchTerm: string): boolean => {
    if (!obj || !searchTerm) return true;
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;

    const searchInValue = (value: any): boolean => {
      if (typeof value === 'string') return value.toLowerCase().includes(term);
      if (typeof value === 'number') return value.toString().includes(term);
      if (Array.isArray(value)) return value.some(v => searchInValue(v));
      if (typeof value === 'object' && value !== null) {
        return Object.values(value).some(v => searchInValue(v));
      }
      return false;
    };

    // Search in specified fields first
    for (const field of config.searchFields) {
      if (searchInValue(obj[field])) return true;
    }
    
    // Then search in all values
    return Object.values(obj).some(v => searchInValue(v));
  };

  const results = useMemo(() => {
    let filtered = data.filter(item => deepSearch(item, query));

    // Apply filters
    Object.entries(activeFilters).forEach(([key, value]) => {
      if (value && value !== 'همه') {
        filtered = filtered.filter((item: any) => {
          const fieldValue = item[key];
          if (typeof fieldValue === 'string') return fieldValue.includes(value);
          if (Array.isArray(fieldValue)) return fieldValue.some(v => v.includes(value));
          return true;
        });
      }
    });

    // Apply sorting
    if (sortBy) {
      filtered.sort((a: any, b: any) => {
        const aVal = a[sortBy] || '';
        const bVal = b[sortBy] || '';
        const comparison = typeof aVal === 'string' 
          ? aVal.localeCompare(bVal, 'fa')
          : aVal - bVal;
        return sortOrder === 'asc' ? comparison : -comparison;
      });
    }

    return filtered;
  }, [data, query, activeFilters, sortBy, sortOrder]);

  const SearchHeader = () => (
    <div className="space-y-4">
      {/* Hero Search */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-yellow-300" size={20} />
            <span className="text-sm font-bold bg-white/20 px-3 py-1 rounded-full">موتور جستجوی پیشرفته</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-black mb-2">{config.title}</h2>
          <p className="text-white/80 mb-6">{config.subtitle}</p>
          
          <div className="relative">
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={config.placeholder}
              className="w-full bg-white text-gray-800 rounded-2xl py-4 px-14 text-lg font-medium outline-none shadow-xl placeholder:text-gray-400 focus:ring-4 ring-white/30"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute left-5 top-1/2 -translate-y-1/2 bg-gray-100 p-2 rounded-full">
                <X size={16} className="text-gray-500" />
              </button>
            )}
          </div>
          
          <div className="flex flex-wrap gap-3 mt-4 text-sm">
            <span className="bg-white/20 px-4 py-2 rounded-xl">🔍 {results.length} نتیجه</span>
            {query && <span className="bg-green-500/30 px-4 py-2 rounded-xl">✨ جستجو در همه فیلدها و مثال‌ها</span>}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border p-4">
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${showFilters ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100'}`}
          >
            <Filter size={18} />
            فیلترها
            <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>

          {config.sortOptions.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-sm">مرتب‌سازی:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-50 rounded-lg px-3 py-2 text-sm font-medium outline-none"
              >
                <option value="">پیش‌فرض</option>
                {config.sortOptions.map(opt => <option key={opt.id} value={opt.id}>{opt.label}</option>)}
              </select>
              {sortBy && (
                <button onClick={() => setSortOrder(o => o === 'asc' ? 'desc' : 'asc')} className="bg-gray-100 p-2 rounded-lg">
                  <SortAsc size={18} className={sortOrder === 'desc' ? 'rotate-180' : ''} />
                </button>
              )}
            </div>
          )}

          {(Object.values(activeFilters).some(v => v) || query) && (
            <button onClick={() => { setActiveFilters({}); setQuery(''); setSortBy(''); }} className="mr-auto text-red-500 font-bold text-sm flex items-center gap-1">
              <X size={16} /> پاک کردن
            </button>
          )}
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t">
                {config.filterOptions.map(filter => (
                  <div key={filter.id}>
                    <label className="text-xs font-bold text-gray-500 mb-1 block">{filter.label}</label>
                    <select
                      value={activeFilters[filter.id] || ''}
                      onChange={(e) => setActiveFilters(prev => ({ ...prev, [filter.id]: e.target.value }))}
                      className="w-full bg-gray-50 border rounded-xl px-3 py-2 text-sm outline-none"
                    >
                      <option value="">همه</option>
                      {filter.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return { results, query, SearchHeader };
}

// ============== POETS ==============
export function Poets() {
  const { poets } = useData();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  
  const { results, SearchHeader } = useAdvancedSearch(poets, {
    title: 'گنجینه شاعران پارسی',
    subtitle: 'جستجو در میان شاعران بزرگ ایران‌زمین',
    placeholder: 'نام شاعر، دوره، سبک، آثار یا بخشی از بیوگرافی...',
    searchFields: ['name', 'era', 'style', 'bio', 'excerpt', 'works'],
    filterOptions: [
      { id: 'era', label: 'دوره تاریخی', options: ['سبک خراسانی', 'سبک عراقی', 'سبک هندی', 'دوره بازگشت', 'معاصر', 'سبک تخیلی'] },
      { id: 'style', label: 'سبک شعری', options: ['حماسی', 'عرفانی', 'غنایی', 'اجتماعی', 'نو', 'کلاسیک'] },
    ],
    sortOptions: [
      { id: 'name', label: 'نام' },
      { id: 'era', label: 'دوره' },
    ]
  });

  const [displayCount, setDisplayCount] = useState(20);
  const relatedItems = selectedItem ? poets.filter(p => p.style === selectedItem.style && p.id !== selectedItem.id).slice(0, 4) : [];

  return (
    <div className="space-y-8 relative">
      {selectedItem && (
        <DetailView 
          item={selectedItem} 
          type="poet" 
          onClose={() => setSelectedItem(null)} 
          relatedItems={relatedItems}
          onItemClick={setSelectedItem}
        />
      )}

      <SearchHeader />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {results.slice(0, displayCount).map((poet: any, i: number) => (
          <motion.div 
            onClick={() => setSelectedItem(poet)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            key={poet.id} 
            className="group bg-white rounded-3xl p-6 shadow-sm border hover:shadow-xl transition-all flex gap-6 cursor-pointer transform hover:-translate-y-1"
          >
            <div className="shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              {poet.name.charAt(0)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-black text-gray-900 group-hover:text-emerald-600 transition-colors">{poet.name}</h3>
                <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">{poet.era}</span>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-3 text-xs text-gray-500">
                {poet.style && <span className="bg-gray-100 px-2 py-1 rounded">📚 {poet.style}</span>}
                {poet.works && <span className="bg-gray-100 px-2 py-1 rounded">📖 {poet.works.slice(0, 2).join('، ')}</span>}
              </div>

              <p className="text-gray-600 text-sm line-clamp-2 mb-3">{poet.bio}</p>

              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-3 rounded-xl border-r-4 border-emerald-400 italic text-gray-700 text-sm">
                « {poet.excerpt} »
              </div>

              <div className="flex justify-end mt-2">
                 <span className="text-emerald-600 text-sm font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    مطالعه کامل <ArrowLeft size={16} />
                 </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {results.length > displayCount && (
          <div className="text-center py-8">
              <p className="text-gray-500 mb-2">نمایش {displayCount} نتیجه از {results.length.toLocaleString()}</p>
              <button 
                onClick={() => setDisplayCount(prev => prev + 50)}
                className="bg-emerald-100 text-emerald-800 px-8 py-3 rounded-xl hover:bg-emerald-200 font-bold text-lg transition-all hover:scale-105"
              >
                📜 نمایش ۵۰ شاعر بیشتر
              </button>
          </div>
      )}
      
      {results.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <Search size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-xl font-bold">نتیجه‌ای یافت نشد</p>
          <p className="text-sm">عبارت دیگری را جستجو کنید</p>
        </div>
      )}
    </div>
  );
}

// ============== GRAMMAR ==============
export function Grammar() {
  const { grammarRules } = useData();
  const [openId, setOpenId] = useState<number | null>(1);
  
  const { results, SearchHeader } = useAdvancedSearch(grammarRules, {
    title: 'دستور زبان جامع فارسی',
    subtitle: 'مجموعه کامل قواعد دستوری زبان فارسی',
    placeholder: 'عنوان قاعده، تعریف، مثال یا خطاهای رایج...',
    searchFields: ['title', 'definition', 'rules', 'commonErrors', 'examples', 'category'],
    filterOptions: [
      { id: 'category', label: 'دسته‌بندی', options: ['نحو', 'صرف', 'نگارش', 'آواشناسی'] },
      { id: 'difficulty', label: 'سطح', options: ['مبتدی', 'متوسط', 'پیشرفته'] },
    ],
    sortOptions: [
      { id: 'title', label: 'عنوان' },
      { id: 'category', label: 'دسته' },
    ]
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <SearchHeader />
      
      <div className="grid gap-4">
        {results.map((rule: any) => (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={rule.id} 
            className="bg-white rounded-2xl shadow-sm border overflow-hidden"
          >
            <button 
              onClick={() => setOpenId(openId === rule.id ? null : rule.id)}
              className={`w-full flex justify-between items-center p-5 text-right transition-colors ${openId === rule.id ? 'bg-indigo-50' : 'hover:bg-gray-50'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${openId === rule.id ? 'bg-indigo-200 text-indigo-700' : 'bg-gray-100'}`}>
                  <BookOpen size={20} />
                </div>
                <div>
                  <span className="text-lg font-black block">{rule.title}</span>
                  <span className="text-xs opacity-70">{rule.category} • {rule.difficulty}</span>
                </div>
              </div>
              {openId === rule.id ? <ChevronUp /> : <ChevronDown />}
            </button>
            
            <AnimatePresence>
              {openId === rule.id && (
                <motion.div 
                  initial={{ height: 0 }} 
                  animate={{ height: 'auto' }} 
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 space-y-4 border-t">
                    <div>
                      <h4 className="font-bold text-indigo-600 mb-2">تعریف</h4>
                      <p className="text-gray-700 leading-7">{rule.definition}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-emerald-50 p-4 rounded-xl">
                        <h4 className="font-bold text-emerald-700 mb-2 text-sm">قواعد</h4>
                        <p className="text-gray-700 text-sm leading-6">{rule.rules}</p>
                      </div>
                      <div className="bg-rose-50 p-4 rounded-xl">
                        <h4 className="font-bold text-rose-700 mb-2 text-sm">خطاهای رایج</h4>
                        <p className="text-gray-700 text-sm leading-6">{rule.commonErrors || 'موردی ثبت نشده'}</p>
                      </div>
                    </div>

                    {rule.examples && (
                      <div className="bg-gray-50 p-4 rounded-xl">
                        <h4 className="font-bold mb-3">مثال‌ها:</h4>
                        <ul className="space-y-2">
                          {rule.examples.map((ex: string, idx: number) => (
                            <li key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                              <span className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-xs shadow">{idx + 1}</span>
                              {ex}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      
      {results.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <Search size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-xl font-bold">قاعده‌ای یافت نشد</p>
        </div>
      )}
    </div>
  );
}

// ============== LITERARY DEVICES ==============
export function LiteraryDevices() {
  const { literaryDevices } = useData();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [displayCount, setDisplayCount] = useState(50);
  
  const { results, SearchHeader } = useAdvancedSearch(literaryDevices, {
    title: 'دنیای آرایه‌های ادبی',
    subtitle: 'مجموعه کامل صنایع و آرایه‌های ادبی فارسی',
    placeholder: 'نام آرایه، تعریف، مثال، شاعر یا ریشه...',
    searchFields: ['title', 'name', 'definition', 'example', 'poet', 'origin', 'category', 'elements'],
    filterOptions: [
      { id: 'category', label: 'دسته‌بندی', options: ['بیان', 'بدیع معنوی', 'بدیع لفظی'] },
    ],
    sortOptions: [
      { id: 'title', label: 'نام آرایه' },
      { id: 'category', label: 'دسته' },
    ]
  });

  const relatedItems = selectedItem ? literaryDevices.filter(d => d.category === selectedItem.category && d.id !== selectedItem.id).slice(0, 4) : [];

  const gradients = [
    'from-purple-500 to-indigo-600',
    'from-rose-500 to-pink-600',
    'from-amber-400 to-orange-500',
    'from-emerald-400 to-teal-500',
    'from-blue-400 to-cyan-500',
    'from-red-500 to-rose-600',
  ];

  return (
    <div className="space-y-8 relative">
       {selectedItem && (
        <DetailView 
          item={selectedItem} 
          type="device" 
          onClose={() => setSelectedItem(null)} 
          relatedItems={relatedItems}
          onItemClick={setSelectedItem}
        />
      )}

      <SearchHeader />

      <div className="columns-1 md:columns-2 xl:columns-3 gap-6 space-y-6">
        {results.slice(0, displayCount).map((device: any, i: number) => (
          <motion.div
            onClick={() => setSelectedItem(device)}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            key={device.id}
            className="break-inside-avoid cursor-pointer"
          >
            <div className="group relative bg-white rounded-[2rem] p-2 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className={`absolute top-0 inset-x-0 h-28 bg-gradient-to-br ${gradients[i % gradients.length]} rounded-t-[1.8rem]`}></div>
              
              <div className="relative pt-10 px-5 pb-5">
                <div className="flex justify-between items-end mb-4">
                  <div className="bg-white p-3 rounded-xl shadow-lg">
                    <h3 className="text-xl font-black text-gray-800">{device.title || device.name}</h3>
                  </div>
                  <span className="bg-white/90 text-xs font-bold px-2 py-1 rounded-full shadow-sm">{device.category}</span>
                </div>
                
                <div className="bg-white rounded-xl p-5 border shadow-sm space-y-3">
                  <p className="text-gray-600 leading-6 text-sm">{device.definition}</p>
                  
                  {device.origin && (
                    <div className="flex items-center gap-2 text-xs text-gray-400 border-t pt-3">
                      <HistoryIcon size={14} /> ریشه: {device.origin}
                    </div>
                  )}
                  
                  <div className={`rounded-xl p-4 bg-gradient-to-r ${gradients[i % gradients.length]} text-white`}>
                    <p className="font-bold text-xs opacity-90 mb-1">📖 مثال ({device.poet || 'ناشناس'}):</p>
                    <p className="font-serif leading-relaxed">« {device.example} »</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {results.length > displayCount && (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-2">نمایش {displayCount} نتیجه از {results.length.toLocaleString()}</p>
          <button 
            onClick={() => setDisplayCount(prev => prev + 100)}
            className="bg-purple-100 text-purple-800 px-8 py-3 rounded-xl hover:bg-purple-200 font-bold text-lg transition-all hover:scale-105"
          >
            🎭 نمایش ۱۰۰ آرایه بیشتر
          </button>
        </div>
      )}

      {results.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <Search size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-xl font-bold">آرایه‌ای یافت نشد</p>
        </div>
      )}
    </div>
  );
}

// ============== FORGOTTEN WORDS ==============
export function ForgottenWords() {
  const { forgottenWords } = useData();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [displayCount, setDisplayCount] = useState(100);
  
  const { results, SearchHeader } = useAdvancedSearch(forgottenWords, {
    title: 'فرهنگ واژگان مهجور',
    subtitle: 'گنجینه واژگان کهن و فراموش‌شده فارسی',
    placeholder: 'واژه، معنی، ریشه، معادل امروزی یا مثال...',
    searchFields: ['word', 'meaning', 'root', 'modernEquivalent', 'example', 'pronunciation'],
    filterOptions: [
      { id: 'status', label: 'وضعیت', options: ['کاملاً مهجور', 'نیمه‌مهجور', 'در حال احیا'] },
      { id: 'root', label: 'ریشه', options: ['پهلوی', 'اوستایی', 'پارسی میانه', 'عربی کهن'] },
    ],
    sortOptions: [
      { id: 'word', label: 'واژه' },
    ]
  });

  const relatedItems = selectedItem ? forgottenWords.filter(w => w.root === selectedItem.root && w.id !== selectedItem.id).slice(0, 4) : [];

  return (
    <div className="space-y-8 max-w-6xl mx-auto relative">
      {selectedItem && (
        <DetailView 
          item={selectedItem} 
          type="word" 
          onClose={() => setSelectedItem(null)} 
          relatedItems={relatedItems}
          onItemClick={setSelectedItem}
        />
      )}

      <SearchHeader />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.slice(0, displayCount).map((word: any) => (
          <motion.div 
            onClick={() => setSelectedItem(word)}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={word.id} 
            className="bg-[#fdfbf7] border border-[#eaddcf] p-6 rounded-2xl relative overflow-hidden group hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <div className="absolute -right-6 -top-6 w-20 h-20 bg-amber-100 rounded-full opacity-50 group-hover:scale-150 transition-transform"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-black text-amber-900">{word.word}</h3>
                <span className="text-xs font-mono text-amber-700 bg-amber-100 px-2 py-1 rounded">/{word.pronunciation}/</span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">معنی:</span>
                  <span className="font-bold text-gray-800 truncate ml-2">{word.meaning}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">معادل امروزی:</span>
                  <span className="font-bold text-emerald-600">{word.modernEquivalent || '-'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">ریشه:</span>
                  <span className="font-bold text-gray-600">{word.root}</span>
                </div>
              </div>
              
              <div className="mt-3 flex justify-end">
                <ArrowLeft size={16} className="text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {results.length > displayCount && (
          <div className="flex justify-center mt-8">
              <button 
                onClick={() => setDisplayCount(prev => prev + 100)}
                className="bg-amber-100 text-amber-800 px-6 py-2 rounded-xl hover:bg-amber-200 transition font-bold"
              >
                  نمایش ۱۰۰ واژه بعدی
              </button>
          </div>
      )}

      {results.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <Search size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-xl font-bold">واژه‌ای یافت نشد</p>
        </div>
      )}
    </div>
  );
}

// ============== HISTORY ==============
export function HistorySection() {
  const { historyTimeline } = useData();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [selectedRuler, setSelectedRuler] = useState<any>(null);
  
  const { results, SearchHeader } = useAdvancedSearch(historyTimeline, {
    title: 'گاه‌شمار تاریخ ایران',
    subtitle: 'تاریخ کامل حکومت‌های ایران‌زمین از مادها تا امروز',
    placeholder: 'نام دوره، فرمانروا، پایتخت، نوآوری یا جزئیات...',
    searchFields: ['era', 'period', 'ruler', 'capital', 'innovation', 'details', 'artStyle'],
    filterOptions: [
      { id: 'era', label: 'دوره', options: ['مادها', 'هخامنشیان', 'اشکانیان', 'ساسانیان', 'صفویان', 'قاجار', 'پهلوی'] },
    ],
    sortOptions: [
      { id: 'id', label: 'ترتیب زمانی' },
      { id: 'era', label: 'نام دوره' },
    ]
  });

  const relatedItems = selectedItem ? historyTimeline.filter(h => h.id !== selectedItem.id).slice(0, 4) : [];

  // صفحه جزئیات فرمانروا
  const RulerDetail = ({ ruler, era, onClose }: { ruler: string; era: string; onClose: () => void }) => {
    const rulerBios: Record<string, string> = {
      'دیاکو': 'دیاکو (۷۲۸-۶۷۵ ق.م) بنیانگذار سلسله ماد و نخستین پادشاه ماد. او قبایل پراکنده مادی را متحد کرد و شهر هگمتانه (همدان) را به عنوان پایتخت بنا نهاد. هرودوت او را داوری عادل و دادگر توصیف می‌کند که مردم او را به پادشاهی برگزیدند.',
      'فرورتیش': 'فرورتیش (۶۷۵-۶۵۳ ق.م) پسر دیاکو و دومین پادشاه ماد. او قلمرو مادها را گسترش داد اما در جنگ با آشوریان کشته شد.',
      'هووخشتره': 'هووخشتره یا کی‌آخسار (۶۵۳-۵۸۵ ق.م) قدرتمندترین پادشاه ماد. او آشور را نابود کرد و نینوا را فتح نمود. قلمرو ماد را تا آسیای صغیر گسترش داد.',
      'آستیاگ': 'آستیاگ (۵۸۵-۵۵۰ ق.م) آخرین پادشاه ماد. پدربزرگ مادری کوروش بزرگ بود. کوروش علیه او شورید و او را شکست داد.',
      'کوروش بزرگ': 'کوروش دوم (۵۵۹-۵۲۹ ق.م) بنیانگذار شاهنشاهی هخامنشی و بزرگترین امپراتوری جهان باستان. اولین منشور حقوق بشر (استوانه کوروش) را صادر کرد. بابل، لیدیه و مادها را فتح کرد. یهودیان را از اسارت آزاد نمود. در جنگ با ماساگت‌ها کشته شد. مقبره او در پاسارگاد قرار دارد.',
      'کمبوجیه': 'کمبوجیه دوم (۵۲۹-۵۲۲ ق.م) پسر کوروش بزرگ. مصر را فتح کرد و فرعون شد. در بازگشت به ایران در راه درگذشت.',
      'داریوش بزرگ': 'داریوش یکم (۵۲۲-۴۸۶ ق.م) بزرگترین سازمان‌دهنده هخامنشی. تخت جمشید را بنا نهاد. جاده شاهی و پست را ایجاد کرد. ساتراپی‌ها را سازمان‌دهی کرد. کتیبه بیستون مهم‌ترین سند تاریخی اوست. در جنگ ماراتن از آتنی‌ها شکست خورد.',
      'خشایارشا': 'خشایارشا یکم (۴۸۶-۴۶۵ ق.م) پسر داریوش. یونان را حمله کرد. ترموپیل را فتح و آتن را سوزاند اما در سالامیس شکست خورد.',
      'اردشیر بابکان': 'اردشیر بابکان (۲۲۴-۲۴۲ م) بنیانگذار سلسله ساسانی. آخرین پادشاه اشکانی اردوان پنجم را شکست داد و سلسله ساسانی را بنا نهاد. دین زرتشتی را دین رسمی ایران کرد.',
      'شاپور اول': 'شاپور یکم (۲۴۱-۲۷۲ م) پسر اردشیر. والریانوس امپراتور روم را اسیر کرد. دانشگاه گندی‌شاپور را توسعه داد.',
      'خسرو انوشیروان': 'خسرو یکم انوشیروان (۵۳۱-۵۷۹ م) عادل‌ترین پادشاه ساسانی. اصلاحات مالیاتی و اداری گسترده انجام داد. دانشگاه گندی‌شاپور در زمان او به اوج رسید. بازی شطرنج در زمان او از هند به ایران آمد.',
      'یزدگرد سوم': 'یزدگرد سوم (۶۳۲-۶۵۱ م) آخرین پادشاه ساسانی. در جنگ‌های قادسیه و نهاوند از اعراب مسلمان شکست خورد. در مرو به قتل رسید.',
      'یعقوب لیث': 'یعقوب لیث صفاری (۸۴۰-۸۷۹ م) بنیانگذار سلسله صفاری. رویگرزاده‌ای از سیستان بود. زبان فارسی را رسمی کرد و از نوشتن عربی در دربار جلوگیری نمود.',
      'اسماعیل سامانی': 'اسماعیل سامانی (۸۴۹-۹۰۷ م) بزرگترین امیر سامانی. دوره طلایی فرهنگ و ادب فارسی در زمان او آغاز شد. رودکی شاعر دربار او بود.',
      'محمود غزنوی': 'سلطان محمود غزنوی (۹۷۱-۱۰۳۰ م) ۱۷ بار به هند لشکرکشی کرد. فردوسی شاهنامه را به نام او سرود اما سلطان محمود قدر او را ندانست.',
      'شاه اسماعیل': 'شاه اسماعیل صفوی (۱۴۸۷-۱۵۲۴ م) بنیانگذار سلسله صفوی. در ۱۴ سالگی تبریز را فتح و سلسله صفوی را بنا نهاد. مذهب شیعه دوازده‌امامی را دین رسمی ایران کرد.',
      'شاه عباس بزرگ': 'شاه عباس یکم (۱۵۸۸-۱۶۲۹ م) بزرگترین پادشاه صفوی. اصفهان را پایتخت کرد و «نصف جهان» نامید. میدان نقش جهان، مسجد شاه و پل سی‌وسه‌پل از آثار اوست. ارتش منظم ایجاد کرد و عثمانی‌ها و ازبکان را شکست داد.',
      'نادرشاه': 'نادرشاه افشار (۱۶۸۸-۱۷۴۷ م) ناپلئون ایران. بزرگترین فاتح تاریخ ایران. افغان‌ها را شکست داد و ایران را آزاد کرد. هند را فتح و کوه نور و دریای نور را آورد. در نهایت در توطئه‌ای کشته شد.',
      'کریم‌خان': 'کریم‌خان زند (۱۷۰۵-۱۷۷۹ م) وکیل‌الرعایا. خود را شاه ننامید و به «وکیل مردم» معروف بود. دوره صلح و آرامش. ارگ کریم‌خان در شیراز از آثار اوست.',
      'رضاشاه': 'رضاشاه پهلوی (۱۸۷۸-۱۹۴۴ م) بنیانگذار سلسله پهلوی. ایران را مدرن کرد: راه‌آهن سراسری، دانشگاه تهران، لغو حجاب، تغییر تقویم. در جنگ جهانی دوم توسط متفقین مجبور به کناره‌گیری شد و در تبعید در ژوهانسبورگ درگذشت.',
      'محمدرضاشاه': 'محمدرضاشاه پهلوی (۱۹۱۹-۱۹۸۰ م) آخرین شاه ایران. انقلاب سفید و اصلاحات ارضی. جشن‌های ۲۵۰۰ ساله. صنعت نفت را ملی نگه داشت. با انقلاب ۱۳۵۷ سرنگون شد و در مصر درگذشت.',
      'آیت‌الله خمینی': 'روح‌الله خمینی (۱۲۸۱-۱۳۶۸ ش) بنیانگذار جمهوری اسلامی ایران. رهبر انقلاب ۱۳۵۷. نظام ولایت فقیه را پایه‌گذاری کرد.',
    };

    const bio = rulerBios[ruler] || `${ruler} یکی از فرمانروایان دوره ${era} بود. اطلاعات تاریخی بیشتر درباره ایشان از طریق پنل مدیریت قابل افزودن است.`;

    return (
      <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm" onClick={onClose}>
        <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
          <div className="bg-gradient-to-br from-amber-700 via-yellow-800 to-orange-900 text-white p-10 rounded-t-3xl relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'url("https://www.transparenttextures.com/patterns/arabesque.png")'}}></div>
            <button onClick={onClose} className="absolute top-4 left-4 bg-white/20 p-2 rounded-full hover:bg-white/40"><X size={20} /></button>
            <span className="bg-white/20 text-sm px-3 py-1 rounded-full mb-4 inline-block">👑 {era}</span>
            <h2 className="text-4xl font-black relative z-10">{ruler}</h2>
          </div>
          <div className="p-8">
            <h3 className="text-xl font-black text-gray-800 mb-4 border-r-4 border-amber-500 pr-4">زندگینامه کامل</h3>
            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
              <p className="text-gray-800 text-lg leading-[2.5] text-justify">{bio}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto relative">
      {selectedItem && (
        <DetailView 
          item={selectedItem} 
          type="history" 
          onClose={() => setSelectedItem(null)} 
          relatedItems={relatedItems}
          onItemClick={setSelectedItem}
        />
      )}

      {selectedRuler && (
        <RulerDetail ruler={selectedRuler.name} era={selectedRuler.era} onClose={() => setSelectedRuler(null)} />
      )}

      <SearchHeader />

      <div className="relative pr-8 space-y-8">
        <div className="absolute right-3 top-0 bottom-0 w-1 bg-rose-200 rounded-full"></div>

        {results.map((item: any) => (
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            key={item.id}
            className="relative group"
          >
            <div className="absolute right-0 top-6 w-6 h-6 bg-rose-500 rounded-full border-4 border-white shadow-md z-10 group-hover:scale-125 transition-transform"></div>

            <div className="mr-10 bg-white p-6 rounded-2xl shadow-sm border hover:shadow-lg transition-all">
              <div className="flex justify-between items-center mb-4 border-b pb-4 cursor-pointer" onClick={() => setSelectedItem(item)}>
                <div>
                  <h3 className="text-2xl font-black text-gray-800">{item.era}</h3>
                  <span className="text-xs font-bold text-gray-400">{item.period}</span>
                </div>
                <div className="text-left">
                  <span className="block text-xs text-gray-400">فرمانروای شاخص</span>
                  <span className="font-bold text-gray-700">{item.ruler}</span>
                </div>
              </div>

              <p className="text-gray-600 text-sm leading-7 mb-4">{item.details}</p>

              {/* فرمانروایان قابل کلیک */}
              {item.rulers && item.rulers.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-black text-gray-600 mb-2">👑 فرمانروایان (کلیک برای جزئیات):</h4>
                  <div className="flex flex-wrap gap-2">
                    {item.rulers.map((rulerName: string, idx: number) => (
                      <button
                        key={idx}
                        onClick={(e) => { e.stopPropagation(); setSelectedRuler({ name: rulerName, era: item.era }); }}
                        className="bg-amber-100 text-amber-900 px-3 py-2 rounded-xl text-sm font-bold hover:bg-amber-300 transition-all hover:scale-105 border border-amber-200 cursor-pointer"
                      >
                        👑 {rulerName}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Pros & Cons */}
              {(item.pros || item.cons) && (
                <div className="grid md:grid-cols-2 gap-3 mb-4">
                  {item.pros && (
                    <div className="bg-green-50 p-3 rounded-xl border border-green-200">
                      <span className="text-xs font-bold text-green-600 block mb-1">✅ مزایا</span>
                      <ul className="text-xs text-green-800 space-y-1">{item.pros.map((p: string, i: number) => <li key={i}>• {p}</li>)}</ul>
                    </div>
                  )}
                  {item.cons && (
                    <div className="bg-red-50 p-3 rounded-xl border border-red-200">
                      <span className="text-xs font-bold text-red-600 block mb-1">❌ معایب</span>
                      <ul className="text-xs text-red-800 space-y-1">{item.cons.map((c: string, i: number) => <li key={i}>• {c}</li>)}</ul>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {item.capital && <span className="flex items-center gap-1 text-xs font-bold bg-gray-100 px-2 py-1 rounded"><MapPin size={12} /> {item.capital}</span>}
                {item.innovation && <span className="flex items-center gap-1 text-xs font-bold bg-indigo-50 px-2 py-1 rounded text-indigo-600">💡 {item.innovation}</span>}
                {item.artStyle && <span className="flex items-center gap-1 text-xs font-bold bg-purple-50 px-2 py-1 rounded text-purple-600">🎨 {item.artStyle}</span>}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {results.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <Search size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-xl font-bold">دوره‌ای یافت نشد</p>
        </div>
      )}
    </div>
  );
}

// ============== TRAITORS ==============
export function Traitors() {
  const { traitors } = useData();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  
  const { results, SearchHeader } = useAdvancedSearch(traitors, {
    title: 'پرونده خیانت‌کاران تاریخ ایران',
    subtitle: 'بررسی بی‌طرفانه پرونده‌های تاریخی',
    placeholder: 'نام، نقش، نوع خیانت، جزئیات یا قربانیان...',
    searchFields: ['name', 'role', 'era', 'treasonType', 'details', 'victims', 'status'],
    filterOptions: [
      { id: 'era', label: 'دوره', options: ['قاجار', 'پهلوی', 'معاصر', 'ساسانی'] },
      { id: 'treasonType', label: 'نوع خیانت', options: ['سیاسی', 'نظامی', 'فرهنگی', 'اقتصادی'] },
      { id: 'evidenceLevel', label: 'درجه اعتبار', options: ['قطعی', 'محرمانه', 'در حال بررسی'] },
    ],
    sortOptions: [
      { id: 'name', label: 'نام' },
      { id: 'era', label: 'دوره' },
    ]
  });

  const relatedItems = selectedItem ? traitors.filter(t => t.era === selectedItem.era && t.id !== selectedItem.id).slice(0, 4) : [];

  return (
    <div className="space-y-8 relative">
       {selectedItem && (
        <DetailView 
          item={selectedItem} 
          type="traitor" 
          onClose={() => setSelectedItem(null)} 
          relatedItems={relatedItems}
          onItemClick={setSelectedItem}
        />
      )}

      <SearchHeader />

      <div className="grid gap-6">
        {results.map((person: any) => (
          <motion.div 
            onClick={() => setSelectedItem(person)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            key={person.id} 
            className="bg-[#fffef0] rounded-xl overflow-hidden shadow-lg border relative group cursor-pointer hover:shadow-2xl transition-all"
          >
            <div className="absolute top-4 left-4 opacity-20 rotate-[-15deg] group-hover:opacity-60 transition-opacity pointer-events-none">
              <div className="border-4 border-red-700 text-red-700 font-black text-xl px-4 py-2 rounded uppercase">
                {person.evidenceLevel || 'CLASSIFIED'}
              </div>
            </div>

            <div className="flex flex-col md:flex-row">
              <div className="md:w-56 bg-[#f0eee5] p-6 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-l">
                <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mb-3 overflow-hidden border-4 border-white shadow grayscale group-hover:grayscale-0 transition-all">
                  <User size={36} className="text-gray-500" />
                </div>
                <h3 className="font-black text-lg text-gray-800">{person.name}</h3>
                <span className="text-sm text-gray-500 font-bold">{person.role}</span>
                <span className="bg-gray-200 text-gray-600 text-[10px] px-2 py-1 rounded-full mt-2">{person.era}</span>
              </div>

              <div className="flex-1 p-6">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-xs font-bold text-gray-400">نوع خیانت</span>
                    <p className="font-bold text-red-700 flex items-center gap-2">
                      <AlertTriangle size={16} /> {person.treasonType}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-400">وضعیت</span>
                    <p className="font-bold text-gray-700 flex items-center gap-2">
                      <Skull size={16} /> {person.status}
                    </p>
                  </div>
                </div>

                <div className="bg-white/50 p-4 rounded-xl border mb-4">
                  <h4 className="font-bold text-gray-800 mb-2 text-sm flex items-center gap-2">
                    <Fingerprint size={16} className="text-gray-400" /> شرح اقدامات
                  </h4>
                  <p className="text-gray-700 text-sm leading-7 line-clamp-3">{person.details}</p>
                </div>

                <div className="flex justify-between items-center mt-2">
                   {person.victims && (
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        قربانیان: {person.victims}
                    </div>
                   )}
                   <span className="text-red-600 text-xs font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                       باز کردن پرونده <ArrowLeft size={14} />
                   </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {results.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <Search size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-xl font-bold">پرونده‌ای یافت نشد</p>
        </div>
      )}
    </div>
  );
}

// ============== ETYMOLOGY ==============
export function Etymology() {
  const { etymology } = useData();

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="bg-gradient-to-br from-cyan-600 via-blue-700 to-indigo-800 rounded-[2rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <h2 className="text-4xl font-black mb-2 relative z-10">📚 واژه‌شناسی و ریشه‌یابی</h2>
        <p className="text-white/80 text-lg relative z-10">کشف ریشه و تاریخچه واژگان فارسی</p>
      </div>

      <div className="grid gap-6">
        {etymology.map((item: any) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-white rounded-2xl p-6 shadow-sm border hover:shadow-lg transition-all"
          >
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-48 shrink-0 flex flex-col items-center justify-center bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border">
                <span className="text-4xl font-black text-blue-800 mb-2">{item.word}</span>
              </div>
              <div className="flex-1 space-y-4">
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
                  <span className="text-xs font-bold text-amber-600 block mb-1">ریشه‌شناسی</span>
                  <p className="text-amber-900 font-bold text-lg">{item.root}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 block mb-1">معنی</span>
                  <p className="text-gray-800 font-bold">{item.meaning}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 block mb-2">واژه‌های هم‌خانواده</span>
                  <div className="flex flex-wrap gap-2">
                    {item.family.map((w: string, i: number) => (
                      <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm font-bold">{w}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

// ============== BOOKS SECTION ==============
export function BooksSection() {
  const { books } = useData();

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="bg-gradient-to-br from-rose-600 via-pink-700 to-purple-800 rounded-[2rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <h2 className="text-4xl font-black mb-2 relative z-10">📕 معرفی کتاب‌های ادبی</h2>
        <p className="text-white/80 text-lg relative z-10">آثار جاودان ادبیات فارسی و جهان</p>
      </div>

      <div className="grid gap-8">
        {books.map((book: any) => (
          <motion.div key={book.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border hover:shadow-xl transition-all"
          >
            <div className="flex flex-col md:flex-row">
              <div className="md:w-64 shrink-0 bg-gradient-to-br from-rose-100 to-purple-100 p-8 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-l">
                <div className="w-28 h-36 bg-white rounded-lg shadow-lg flex items-center justify-center mb-4 border-2 border-rose-200">
                  <BookOpen size={40} className="text-rose-400" />
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-1">{book.title}</h3>
                <p className="text-rose-600 font-bold">✍️ {book.author}</p>
                <p className="text-gray-500 text-sm mt-1">📅 {book.year}</p>
                <div className="flex items-center gap-1 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-lg ${i < Math.floor(book.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>⭐</span>
                  ))}
                  <span className="text-sm font-bold text-gray-600 mr-1">{book.rating}/۵</span>
                </div>
              </div>

              <div className="flex-1 p-8 space-y-4">
                <div>
                  <h4 className="font-bold text-gray-800 mb-2 text-lg">📄 خلاصه کتاب</h4>
                  <p className="text-gray-600 leading-8">{book.summary}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                    <span className="text-xs font-bold text-green-600 block mb-1">🎯 مناسب برای</span>
                    <p className="text-green-800 font-bold text-sm">{book.audience}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                    <span className="text-xs font-bold text-blue-600 block mb-1">💡 چرا بخوانیم؟</span>
                    <p className="text-blue-800 font-bold text-sm">{book.whyRead}</p>
                  </div>
                </div>
                {book.suggestions && (
                  <div>
                    <span className="text-xs font-bold text-gray-400 block mb-2">📚 کتاب‌های پیشنهادی مشابه</span>
                    <div className="flex flex-wrap gap-2">
                      {book.suggestions.map((s: string, i: number) => (
                        <span key={i} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-lg text-sm font-bold">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                <button
                  onClick={() => {
                    const blob = new Blob([`کتاب: ${book.title}\nنویسنده: ${book.author}\n\n${book.summary}\n\nچرا بخوانیم: ${book.whyRead}`], { type: 'text/plain;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${book.title}.txt`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="bg-rose-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-rose-700 text-sm flex items-center gap-2 w-fit"
                >
                  ⬇️ دانلود خلاصه کتاب
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

// ============== LITERARY TIMELINE ==============
export function LiteraryTimelinePage() {
  const { timeline } = useData();
  const [selected, setSelected] = useState<any>(null);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-amber-600 via-orange-700 to-red-800 rounded-[2rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <h2 className="text-4xl font-black mb-2 relative z-10">⏳ خط زمان ادبیات فارسی</h2>
        <p className="text-white/80 text-lg relative z-10">سفر در تاریخ هزار ساله شعر پارسی</p>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">{selected.century}</span>
                <h3 className="text-3xl font-black mt-2">{selected.poet}</h3>
                <p className="text-gray-500 font-bold">{selected.title}</p>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 hover:bg-gray-100 rounded-full"><X size={24} /></button>
            </div>
            <p className="text-gray-700 leading-8 text-lg">{selected.details}</p>
            <div className="mt-6 bg-amber-50 p-4 rounded-xl border border-amber-200">
              <span className="font-bold text-amber-800">رویداد تاریخی: </span>
              <span className="text-amber-700">{selected.event}</span>
            </div>
          </div>
        </div>
      )}

      <div className="relative pr-10">
        <div className="absolute right-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 via-orange-500 to-red-500 rounded-full"></div>

        {timeline.map((item: any, idx: number) => (
          <motion.div key={item.id} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="relative mb-8 cursor-pointer group" onClick={() => setSelected(item)}
          >
            <div className="absolute right-0 top-4 w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full border-4 border-white shadow-lg z-10 flex items-center justify-center text-white text-xs font-black group-hover:scale-125 transition-transform">
              {idx + 1}
            </div>

            <div className="mr-14 bg-white p-6 rounded-2xl shadow-sm border hover:shadow-xl transition-all group-hover:-translate-x-2">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded">{item.century} ← {item.year}</span>
                  <h3 className="text-2xl font-black text-gray-800 mt-1">{item.poet}</h3>
                </div>
                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">{item.title}</span>
              </div>
              <p className="text-gray-600 text-sm leading-7 mb-2">{item.event}</p>
              <span className="text-amber-600 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                مشاهده جزئیات <ArrowLeft size={14} />
              </span>
            </div>

            {idx < timeline.length - 1 && (
              <div className="absolute right-[1.9rem] top-12 bottom-0 flex flex-col items-center">
                <div className="text-gray-300 text-lg">↓</div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

// ============== FOOTER ==============
function Footer() {
  return (
    <div className="text-center py-8 mt-12 border-t border-gray-200 text-gray-500 text-sm">
      <p className="font-bold text-gray-700 mb-1">طراحی و توسعه: کیان حسینی نسب</p>
      <p>© تمامی حقوق محفوظ است | روزنامه دیواری دیجیتال</p>
    </div>
  );
}
