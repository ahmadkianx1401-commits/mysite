import { useState, useMemo } from 'react';
import { Search, Filter, X, ChevronDown, SortAsc, SortDesc, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FilterOption {
  id: string;
  label: string;
  options: string[];
}

interface AdvancedSearchProps {
  data: any[];
  searchFields: string[];
  filterOptions: FilterOption[];
  placeholder: string;
  onResults: (results: any[]) => void;
  sortOptions?: { id: string; label: string }[];
  title: string;
  subtitle: string;
  resultCount?: number;
}

export function AdvancedSearch({
  data,
  searchFields,
  filterOptions,
  placeholder,
  onResults,
  sortOptions = [],
  title,
  subtitle,
  resultCount,
}: AdvancedSearchProps) {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [isSearching, setIsSearching] = useState(false);

  // Deep search function - searches in all fields including nested arrays and objects
  const deepSearch = (obj: any, searchTerm: string): boolean => {
    if (!obj) return false;
    
    const term = searchTerm.toLowerCase().trim();
    
    // Check all specified search fields
    for (const field of searchFields) {
      const value = obj[field];
      
      if (typeof value === 'string' && value.toLowerCase().includes(term)) {
        return true;
      }
      
      if (Array.isArray(value)) {
        for (const item of value) {
          if (typeof item === 'string' && item.toLowerCase().includes(term)) {
            return true;
          }
          if (typeof item === 'object' && deepSearch(item, term)) {
            return true;
          }
        }
      }
      
      if (typeof value === 'object' && value !== null) {
        if (deepSearch(value, term)) {
          return true;
        }
      }
    }
    
    // Also search in all object values for comprehensive search
    const allValues = Object.values(obj);
    for (const value of allValues) {
      if (typeof value === 'string' && value.toLowerCase().includes(term)) {
        return true;
      }
    }
    
    return false;
  };

  // Apply filters
  const applyFilters = (items: any[]): any[] => {
    return items.filter(item => {
      for (const [filterId, filterValue] of Object.entries(activeFilters)) {
        if (filterValue && filterValue !== 'همه') {
          const itemValue = item[filterId];
          if (typeof itemValue === 'string' && !itemValue.includes(filterValue)) {
            return false;
          }
          if (Array.isArray(itemValue) && !itemValue.some(v => v.includes(filterValue))) {
            return false;
          }
        }
      }
      return true;
    });
  };

  // Sort results
  const sortResults = (items: any[]): any[] => {
    if (!sortBy) return items;
    
    return [...items].sort((a, b) => {
      const aVal = a[sortBy] || '';
      const bVal = b[sortBy] || '';
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' 
          ? aVal.localeCompare(bVal, 'fa') 
          : bVal.localeCompare(aVal, 'fa');
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      return 0;
    });
  };

  // Main search function
  const performSearch = useMemo(() => {
    setIsSearching(true);
    
    let results = [...data];
    
    // Apply text search
    if (query.trim()) {
      results = results.filter(item => deepSearch(item, query));
    }
    
    // Apply filters
    results = applyFilters(results);
    
    // Apply sorting
    results = sortResults(results);
    
    setTimeout(() => setIsSearching(false), 300);
    
    onResults(results);
    return results;
  }, [query, activeFilters, sortBy, sortOrder, data]);

  const handleFilterChange = (filterId: string, value: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterId]: value
    }));
  };

  const clearFilters = () => {
    setActiveFilters({});
    setQuery('');
    setSortBy('');
  };

  const activeFilterCount = Object.values(activeFilters).filter(v => v && v !== 'همه').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-yellow-300" size={24} />
            <span className="text-sm font-bold bg-white/20 px-3 py-1 rounded-full">موتور جستجوی هوشمند</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black mb-3">{title}</h2>
          <p className="text-white/80 text-lg mb-8">{subtitle}</p>
          
          {/* Main Search Input */}
          <div className="relative">
            <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {isSearching ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <Search size={24} className="text-gray-400" />
              )}
            </div>
            
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-white text-gray-800 rounded-2xl py-5 px-16 text-lg font-medium outline-none shadow-xl placeholder:text-gray-400 focus:ring-4 ring-white/30 transition-all"
            />
            
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute left-5 top-1/2 -translate-y-1/2 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors"
              >
                <X size={18} className="text-gray-500" />
              </button>
            )}
          </div>
          
          {/* Quick Stats */}
          <div className="flex flex-wrap gap-4 mt-6 text-sm">
            <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-xl">
              🔍 نتایج: <strong>{resultCount ?? performSearch.length}</strong> مورد
            </span>
            {query && (
              <span className="bg-green-500/30 backdrop-blur px-4 py-2 rounded-xl">
                ✨ جستجو در تمام فیلدها و مثال‌ها
              </span>
            )}
          </div>
        </div>
      </div>
      
      {/* Filters Bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-wrap items-center gap-4">
          {/* Toggle Filters Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
              showFilters || activeFilterCount > 0
                ? 'bg-indigo-100 text-indigo-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Filter size={18} />
            فیلترها
            {activeFilterCount > 0 && (
              <span className="bg-indigo-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown size={16} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
          
          {/* Sort Options */}
          {sortOptions.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-sm">مرتب‌سازی:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-50 border-0 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 ring-indigo-200"
              >
                <option value="">پیش‌فرض</option>
                {sortOptions.map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
              
              {sortBy && (
                <button
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  className="bg-gray-100 p-2 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  {sortOrder === 'asc' ? <SortAsc size={18} /> : <SortDesc size={18} />}
                </button>
              )}
            </div>
          )}
          
          {/* Clear Filters */}
          {(activeFilterCount > 0 || query || sortBy) && (
            <button
              onClick={clearFilters}
              className="mr-auto flex items-center gap-2 text-red-500 hover:text-red-600 font-bold text-sm"
            >
              <X size={16} />
              پاک کردن همه
            </button>
          )}
        </div>
        
        {/* Expanded Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
                {filterOptions.map(filter => (
                  <div key={filter.id} className="space-y-2">
                    <label className="text-xs font-bold text-gray-500">{filter.label}</label>
                    <select
                      value={activeFilters[filter.id] || ''}
                      onChange={(e) => handleFilterChange(filter.id, e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 ring-indigo-200 focus:border-indigo-300"
                    >
                      <option value="">همه</option>
                      {filter.options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Active Filter Tags */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(activeFilters)
            .filter(([_, value]) => value && value !== 'همه')
            .map(([key, value]) => (
              <span
                key={key}
                className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-bold"
              >
                {value}
                <button
                  onClick={() => handleFilterChange(key, '')}
                  className="hover:bg-indigo-200 rounded-full p-0.5"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
        </div>
      )}
    </div>
  );
}

export default AdvancedSearch;
