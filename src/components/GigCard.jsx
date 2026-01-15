import { Link } from 'react-router-dom';
import { FiDollarSign, FiUser, FiClock, FiArrowRight } from 'react-icons/fi';

const GigCard = ({ gig }) => {
  const statusConfig = {
    open: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      dot: 'bg-emerald-500'
    },
    assigned: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      dot: 'bg-blue-500'
    }
  };

  const status = statusConfig[gig.status] || statusConfig.open;

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-6 card-hover overflow-hidden relative">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>

      <div className="relative">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
            {gig.title}
          </h3>
          <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.text} border ${status.border}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>
            {gig.status}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-5 line-clamp-2 leading-relaxed">
          {gig.description}
        </p>

        {/* Budget & Owner */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <FiDollarSign className="text-white text-lg" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Budget</p>
              <p className="font-bold text-gray-900">${gig.budget}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
              {gig.ownerId?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Posted by</p>
              <p className="text-sm font-medium text-gray-700">{gig.ownerId?.name || 'Anonymous'}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <FiClock />
            {new Date(gig.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </div>
          <Link
            to={`/gig/${gig._id}`}
            className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-semibold text-sm group/link"
          >
            View Details
            <FiArrowRight className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GigCard;
