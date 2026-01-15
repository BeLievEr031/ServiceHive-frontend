import { FiDollarSign, FiUser, FiCheck, FiX, FiClock } from 'react-icons/fi';

const BidCard = ({ bid, isOwner, onHire, isLoading }) => {
  const statusConfig = {
    pending: { color: 'bg-yellow-100 text-yellow-800', icon: <FiClock /> },
    hired: { color: 'bg-green-100 text-green-800', icon: <FiCheck /> },
    rejected: { color: 'bg-red-100 text-red-800', icon: <FiX /> }
  };

  const status = statusConfig[bid.status];

  return (
    <div className="bg-white rounded-lg shadow p-5 border border-gray-100">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
            <FiUser className="text-indigo-600" />
          </div>
          <div>
            <h4 className="font-medium text-gray-900">
              {bid.freelancerId?.name || 'Anonymous'}
            </h4>
            <p className="text-sm text-gray-500">{bid.freelancerId?.email}</p>
          </div>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${status.color}`}>
          {status.icon}
          {bid.status}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4">{bid.message}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-lg font-bold text-gray-900">
          <FiDollarSign className="text-green-600" />
          {bid.price}
        </div>

        {isOwner && bid.status === 'pending' && (
          <button
            onClick={() => onHire(bid._id)}
            disabled={isLoading}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <FiCheck />
            {isLoading ? 'Hiring...' : 'Hire'}
          </button>
        )}
      </div>
    </div>
  );
};

export default BidCard;
