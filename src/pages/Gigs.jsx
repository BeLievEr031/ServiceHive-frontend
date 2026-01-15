import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGigs } from '../store/gigsSlice';
import GigCard from '../components/GigCard';
import Loader from '../components/Loader';
import { FiSearch, FiBriefcase, FiFilter } from 'react-icons/fi';

const Gigs = () => {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const dispatch = useDispatch();
  const { gigs, isLoading } = useSelector((state) => state.gigs);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    dispatch(fetchGigs(debouncedSearch));
  }, [dispatch, debouncedSearch]);

  return (
    <div className="min-h-screen mesh-gradient">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in">
              Find Your Next Project
            </h1>
            <p className="text-indigo-100 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Browse through hundreds of open gigs and start earning today
            </p>

            {/* Search Box */}
            <div className="max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="relative">
                <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search gigs by title, skills, or keywords..."
                  className="w-full pl-14 pr-6 py-4 bg-white text-gray-900 rounded-2xl shadow-2xl shadow-indigo-900/20 focus:ring-4 focus:ring-white/30 outline-none transition-all duration-300 text-lg"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {search ? `Results for "${search}"` : 'All Open Gigs'}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {gigs.length} {gigs.length === 1 ? 'gig' : 'gigs'} available
            </p>
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
          </div>
        ) : gigs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiBriefcase className="text-4xl text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No gigs found</h3>
            <p className="text-gray-500 max-w-md mx-auto">
              {search
                ? `We couldn't find any gigs matching "${search}". Try a different search term.`
                : 'There are no open gigs at the moment. Check back later for new opportunities!'}
            </p>
            {search && (
              <button
                onClick={() => setSearch('')}
                className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gigs.map((gig, index) => (
              <div
                key={gig._id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <GigCard gig={gig} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gigs;
