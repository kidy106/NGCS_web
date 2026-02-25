import { useState } from 'react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const ProductComments = ({ productId, productName }) => {
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      setSubmitted(true);
      setComment('');
      setRating(0);
    }
  };

  if (submitted) {
    return (
      <div className="mt-4 p-4 rounded-lg bg-electric-blue/10 border border-electric-blue/20">
        <p className="text-electric-blue font-medium">Thank you for your feedback!</p>
        <p className="text-sm text-navy-600 mt-1">Your comment has been submitted for {productName}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3">
      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1">Your rating</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="p-1 transition-colors"
              aria-label={`Rate ${star} stars`}
            >
              <svg
                className={`w-5 h-5 ${star <= rating ? 'text-amber-400' : 'text-navy-300'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <Input
        placeholder="Share your experience with this product..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      />
      <Button type="submit" variant="primary" size="sm">
        Submit Comment
      </Button>
    </form>
  );
};

export default ProductComments;
