import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, MapPin, X, ChevronDown } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { properties, locations, propertyTypes } from '../data/properties';

const sortOptions = [
  { value: 'featured', label: 'Featured First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'reviews', label: 'Most Reviewed' },
];

export default function Properties() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('All');
  const [type, setType] = useState('All');
  const [maxPrice, setMaxPrice] = useState(500);
  const [minBeds, setMinBeds] = useState(1);
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...properties];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q) || p.type.toLowerCase().includes(q));
    }
    if (location !== 'All') list = list.filter(p => p.location === location);
    if (type !== 'All') list = list.filter(p => p.type === type);
    list = list.filter(p => p.pricePerNight <= maxPrice && p.beds >= minBeds);

    list.sort((a, b) => {
      if (sort === 'price-asc') return a.pricePerNight - b.pricePerNight;
      if (sort === 'price-desc') return b.pricePerNight - a.pricePerNight;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'reviews') return b.reviews - a.reviews;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });

    return list;
  }, [search, location, type, maxPrice, minBeds, sort]);

  const clearFilters = () => {
    setSearch('');
    setLocation('All');
    setType('All');
    setMaxPrice(500);
    setMinBeds(1);
    setSort('featured');
  };

  const hasFilters = search || location !== 'All' || type !== 'All' || maxPrice < 500 || minBeds > 1;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-700 to-brand-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Find Your Perfect Stay</h1>
          <p className="text-brand-200">Handpicked properties across Bosnia & Herzegovina</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, location..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <select value={location} onChange={e => setLocation(e.target.value)} className="input-field md:w-44">
              {locations.map(l => <option key={l}>{l}</option>)}
            </select>
            <select value={type} onChange={e => setType(e.target.value)} className="input-field md:w-40">
              {propertyTypes.map(t => <option key={t}>{t}</option>)}
            </select>
            <div className="flex gap-2">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-colors ${filtersOpen ? 'bg-brand-50 border-brand-400 text-brand-700' : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-white'}`}
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
              {hasFilters && (
                <button onClick={clearFilters} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 text-red-600 border border-red-100 text-sm font-medium hover:bg-red-100 transition-colors">
                  <X className="w-4 h-4" /> Clear
                </button>
              )}
            </div>
          </div>

          {/* Expanded filters */}
          {filtersOpen && (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mt-5 pt-5 border-t border-gray-100 animate-in">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Price: <span className="text-brand-600">${maxPrice}/night</span>
                </label>
                <input type="range" min={30} max={500} step={10} value={maxPrice}
                  onChange={e => setMaxPrice(+e.target.value)}
                  className="w-full accent-brand-600" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>$30</span><span>$500</span></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Beds: <span className="text-brand-600">{minBeds}+</span>
                </label>
                <input type="range" min={1} max={8} value={minBeds}
                  onChange={e => setMinBeds(+e.target.value)}
                  className="w-full accent-brand-600" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1</span><span>8</span></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <select value={sort} onChange={e => setSort(e.target.value)} className="input-field">
                  {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Location pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          {locations.map(loc => (
            <button key={loc} onClick={() => setLocation(loc)}
              className={`flex items-center gap-1.5 shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all ${location === loc ? 'bg-brand-600 text-white border-brand-600 shadow' : 'bg-white border-gray-200 text-gray-600 hover:border-brand-300'}`}>
              {loc !== 'All' && <MapPin className="w-3.5 h-3.5" />}
              {loc}
            </button>
          ))}
        </div>

        {/* Results header */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-gray-600 text-sm">
            <span className="font-semibold text-gray-900">{filtered.length}</span> {filtered.length === 1 ? 'property' : 'properties'} found
            {location !== 'All' && <span className="text-brand-600"> in {location}</span>}
          </p>
          {!filtersOpen && (
            <select value={sort} onChange={e => setSort(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-400">
              {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(p => <PropertyCard key={p.id} property={p} featured={p.featured} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters or search query</p>
            <button onClick={clearFilters} className="btn-primary">Clear All Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
