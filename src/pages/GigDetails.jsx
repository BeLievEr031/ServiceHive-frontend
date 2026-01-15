import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGig } from '../store/gigsSlice';
import { fetchBidsForGig, createBid, hireBid, clearBids } from '../store/bidsSlice';
import BidCard from '../components/BidCard';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';
import { FiDollarSign, FiUser, FiClock, FiSend } from 'react-icons/fi';

const GigDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { currentGig, isLoading: gigLoading } = useSelector((state) => state.gigs);
  const { bids, isLoading: bidsLoading } = useSelector((state) => state.bids);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [bidForm, setBidForm] = useState({ message: '', price: '' });
  const [submitting, setSubmitting] = useState(false);

  const isOwner = user && currentGig?.ownerId?._id === user._id;

  useEffect(() => {
    dispatch(fetchGig(id));
    return () => {
      dispatch(clearBids());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (isOwner && currentGig) {
      dispatch(fetchBidsForGig(id));
    }
  }, [dispatch, id, isOwner, currentGig]);

  const handleBidSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to submit a bid');
      navigate('/login');
      return;
    }

    if (!bidForm.message.trim() || !bidForm.price) {
      toast.error('Please fill in all fields');
      return;
    }

    setSubmitting(true);
    try {
      await dispatch(createBid({
        gigId: id,
        message: bidForm.message,
        price: Number(bidForm.price)
      })).unwrap();
      toast.success('Bid submitted successfully!');
      setBidForm({ message: '', price: '' });
    } catch (error) {
      toast.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleHire = async (bidId) => {
    try {
      await dispatch(hireBid(bidId)).unwrap();
      toast.success('Freelancer hired successfully!');
      dispatch(fetchGig(id));
    } catch (error) {
      toast.error(error);
    }
  };

  if (gigLoading || !currentGig) {
    return <Loader />;
  }

  const statusColors = {
    open: 'bg-green-100 text-green-800',
    assigned: 'bg-blue-100 text-blue-800'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gig Details */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl font-bold text-gray-900">{currentGig.title}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[currentGig.status]}`}>
              {currentGig.status}
            </span>
          </div>

          <p className="text-gray-600 mb-6 whitespace-pre-wrap">{currentGig.description}</p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500 border-t pt-6">
            <div className="flex items-center gap-2">
              <FiDollarSign className="text-green-600" />
              <span className="font-semibold text-gray-900 text-lg">${currentGig.budget}</span>
              <span>Budget</span>
            </div>
            <div className="flex items-center gap-2">
              <FiUser className="text-indigo-600" />
              <span>{currentGig.ownerId?.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <FiClock className="text-gray-400" />
              <span>{new Date(currentGig.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Bids Section for Owner */}
        {isOwner && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Bids Received ({bids.length})
            </h2>

            {bidsLoading ? (
              <Loader />
            ) : bids.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No bids yet. Check back later!</p>
            ) : (
              <div className="space-y-4">
                {bids.map((bid) => (
                  <BidCard
                    key={bid._id}
                    bid={bid}
                    isOwner={isOwner}
                    onHire={handleHire}
                    isLoading={bidsLoading}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Bid Form for Non-Owners */}
        {!isOwner && currentGig.status === 'open' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Submit Your Bid</h2>

            {!isAuthenticated ? (
              <p className="text-gray-600">
                Please{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="text-indigo-600 hover:underline"
                >
                  login
                </button>{' '}
                to submit a bid.
              </p>
            ) : (
              <form onSubmit={handleBidSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Proposal
                  </label>
                  <textarea
                    value={bidForm.message}
                    onChange={(e) => setBidForm({ ...bidForm, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition resize-none"
                    placeholder="Describe why you're the right person for this job..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Price ($)
                  </label>
                  <input
                    type="number"
                    value={bidForm.price}
                    onChange={(e) => setBidForm({ ...bidForm, price: e.target.value })}
                    min="1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                    placeholder="Enter your bid amount"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <FiSend />
                      Submit Bid
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Assigned Message */}
        {currentGig.status === 'assigned' && !isOwner && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
            <p className="text-blue-800">This gig has already been assigned to a freelancer.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GigDetails;
