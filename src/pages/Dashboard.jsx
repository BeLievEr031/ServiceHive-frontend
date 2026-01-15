import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyGigs } from '../store/gigsSlice';
import { fetchMyBids } from '../store/bidsSlice';
import { useSocket } from '../hooks/useSocket';
import { FiBriefcase, FiFileText, FiDollarSign, FiCheck, FiClock, FiX, FiPlus, FiArrowRight, FiTrendingUp } from 'react-icons/fi';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('myGigs');
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { myGigs, isLoading: gigsLoading } = useSelector((state) => state.gigs);
  const { myBids, isLoading: bidsLoading } = useSelector((state) => state.bids);

  // Initialize socket for real-time notifications
  useSocket();

  useEffect(() => {
    dispatch(fetchMyGigs());
    dispatch(fetchMyBids());
  }, [dispatch]);

  const stats = [
    {
      label: 'My Gigs',
      value: myGigs.length,
      icon: FiBriefcase,
      color: 'indigo',
      gradient: 'from-indigo-500 to-indigo-600'
    },
    {
      label: 'My Bids',
      value: myBids.length,
      icon: FiFileText,
      color: 'emerald',
      gradient: 'from-emerald-500 to-emerald-600'
    },
    {
      label: 'Pending',
      value: myBids.filter(b => b.status === 'pending').length,
      icon: FiClock,
      color: 'amber',
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      label: 'Hired',
      value: myBids.filter(b => b.status === 'hired').length,
      icon: FiCheck,
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  const statusConfig = {
    open: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    assigned: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
    pending: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
    hired: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    rejected: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' }
  };

  return (
    <div className="min-h-screen mesh-gradient">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="animate-fade-in">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-indigo-200 text-sm">Welcome back</p>
                  <h1 className="text-2xl md:text-3xl font-bold">{user?.name}</h1>
                </div>
              </div>
            </div>
            <Link
              to="/post-gig"
              className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg group animate-fade-in"
              style={{ animationDelay: '0.1s' }}
            >
              <FiPlus className="text-lg" />
              Post New Gig
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 -mt-16">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl shadow-xl p-5 card-hover animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                  <stat.icon className="text-xl text-white" />
                </div>
                <FiTrendingUp className={`text-${stat.color}-500`} />
              </div>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Tab Headers */}
          <div className="border-b border-gray-100">
            <div className="flex">
              <button
                onClick={() => setActiveTab('myGigs')}
                className={`flex-1 md:flex-none px-8 py-4 font-semibold transition-all duration-300 relative ${
                  activeTab === 'myGigs'
                    ? 'text-indigo-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <FiBriefcase />
                  My Gigs
                  <span className="bg-indigo-100 text-indigo-600 text-xs px-2 py-0.5 rounded-full">
                    {myGigs.length}
                  </span>
                </span>
                {activeTab === 'myGigs' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab('myBids')}
                className={`flex-1 md:flex-none px-8 py-4 font-semibold transition-all duration-300 relative ${
                  activeTab === 'myBids'
                    ? 'text-indigo-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <FiFileText />
                  My Bids
                  <span className="bg-emerald-100 text-emerald-600 text-xs px-2 py-0.5 rounded-full">
                    {myBids.length}
                  </span>
                </span>
                {activeTab === 'myBids' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
                )}
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'myGigs' && (
              <>
                {gigsLoading ? (
                  <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-600 border-t-transparent"></div>
                  </div>
                ) : myGigs.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FiBriefcase className="text-4xl text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No gigs yet</h3>
                    <p className="text-gray-500 mb-6 max-w-sm mx-auto">
                      Start posting gigs to find talented freelancers for your projects.
                    </p>
                    <Link
                      to="/post-gig"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/30"
                    >
                      <FiPlus />
                      Post Your First Gig
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myGigs.map((gig, index) => {
                      const status = statusConfig[gig.status];
                      return (
                        <Link
                          key={gig._id}
                          to={`/gig/${gig._id}`}
                          className="block bg-gray-50 hover:bg-gray-100 rounded-xl p-5 transition-all duration-300 group animate-fade-in"
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors truncate">
                                {gig.title}
                              </h3>
                              <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                                {gig.description}
                              </p>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg">
                                <FiDollarSign className="text-emerald-600" />
                                <span className="font-bold text-emerald-700">{gig.budget}</span>
                              </div>
                              <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${status.bg} ${status.text}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>
                                {gig.status}
                              </span>
                              <FiArrowRight className="text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {activeTab === 'myBids' && (
              <>
                {bidsLoading ? (
                  <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-600 border-t-transparent"></div>
                  </div>
                ) : myBids.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FiFileText className="text-4xl text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No bids yet</h3>
                    <p className="text-gray-500 mb-6 max-w-sm mx-auto">
                      Browse available gigs and start bidding to win projects.
                    </p>
                    <Link
                      to="/gigs"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/30"
                    >
                      Browse Gigs
                      <FiArrowRight />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myBids.map((bid, index) => {
                      const status = statusConfig[bid.status];
                      return (
                        <Link
                          key={bid._id}
                          to={`/gig/${bid.gigId?._id}`}
                          className="block bg-gray-50 hover:bg-gray-100 rounded-xl p-5 transition-all duration-300 group animate-fade-in"
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors truncate">
                                {bid.gigId?.title || 'Gig Not Found'}
                              </h3>
                              <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                                {bid.message}
                              </p>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg">
                                <FiDollarSign className="text-emerald-600" />
                                <span className="font-bold text-emerald-700">{bid.price}</span>
                              </div>
                              <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${status.bg} ${status.text}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>
                                {bid.status}
                              </span>
                              <FiArrowRight className="text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
