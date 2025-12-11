import React, { useState, useEffect } from 'react';
import { Star, ThumbsUp, ThumbsDown, Edit, Save, X, Trash2 } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Rating from '../ui/Rating';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../../config/supabase';

interface ReviewSectionProps {
  academyId: string;
}

interface ReviewFormData {
  rating: number;
  content: string;
  pros: string;
  cons: string;
  teachingQuality: number;
  facilities: number;
  curriculum: number;
  communication: number;
}

interface Comment {
  id: string;
  reviewId: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: string;
}
const ReviewSection: React.FC<ReviewSectionProps> = ({ academyId }) => {
  const { user } = useAuth();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [comments, setComments] = useState<Comment[]>(() => {
    const stored = localStorage.getItem('reviewComments');
    return stored ? JSON.parse(stored) : [];
  });
  const [showCommentForm, setShowCommentForm] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [reviewForm, setReviewForm] = useState<ReviewFormData>({
    rating: 5,
    content: '',
    pros: '',
    cons: '',
    teachingQuality: 5,
    facilities: 5,
    curriculum: 5,
    communication: 5
  });

  // Load reviews from Supabase
  useEffect(() => {
    loadReviewsFromSupabase();

    const storedComments = localStorage.getItem('reviewComments');
    if (storedComments) {
      setComments(JSON.parse(storedComments));
    }

    const handleReviewsUpdate = () => {
      loadReviewsFromSupabase();
    };

    window.addEventListener('reviewsUpdated', handleReviewsUpdate);

    return () => {
      window.removeEventListener('reviewsUpdated', handleReviewsUpdate);
    };
  }, []);

  const loadReviewsFromSupabase = async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        *,
        user_profiles (
          name
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading reviews:', error);
      return;
    }

    if (data) {
      const formattedReviews = data.map((review: any) => ({
        id: review.id,
        academyId: review.academy_id,
        userId: review.user_id,
        userName: review.user_profiles?.name || 'Unknown',
        rating: review.rating,
        content: review.content,
        pros: review.pros || [],
        cons: review.cons || [],
        teachingQuality: review.teaching_quality,
        facilities: review.facilities,
        curriculum: review.curriculum,
        communication: review.communication,
        verified: review.verified,
        createdAt: review.created_at,
        updatedAt: review.updated_at
      }));
      setReviews(formattedReviews);
    }
  };

  // Filter reviews and comments for this academy
  const academyReviews = reviews.filter(review => review.academyId === academyId);

  const getReviewComments = (reviewId: string) => {
    return comments.filter(comment => comment.reviewId === reviewId);
  };

  const saveComments = (newComments: Comment[]) => {
    setComments(newComments);
    localStorage.setItem('reviewComments', JSON.stringify(newComments));
  };

  const handleAddComment = (reviewId: string) => {
    if (!user) {
      alert('댓글을 작성하려면 로그인이 필요합니다.');
      return;
    }

    if (!commentText.trim()) {
      alert('댓글 내용을 입력해주세요.');
      return;
    }

    const newComment: Comment = {
      id: Date.now().toString(),
      reviewId,
      userId: user.id,
      userName: user.name,
      content: commentText.trim(),
      createdAt: new Date().toISOString()
    };

    const updatedComments = [...comments, newComment];
    saveComments(updatedComments);
    setCommentText('');
    setShowCommentForm(null);
  };

  const handleDeleteComment = (commentId: string) => {
    if (window.confirm('정말로 이 댓글을 삭제하시겠습니까?')) {
      const updatedComments = comments.filter(comment => comment.id !== commentId);
      saveComments(updatedComments);
    }
  };

  const startEditingReview = (review: any) => {
    setEditingReviewId(review.id);
    setReviewForm({
      rating: review.rating,
      content: review.content,
      pros: review.pros.join(', '),
      cons: review.cons.join(', '),
      teachingQuality: review.teachingQuality,
      facilities: review.facilities,
      curriculum: review.curriculum,
      communication: review.communication
    });
  };

  const cancelEditingReview = () => {
    setEditingReviewId(null);
    setReviewForm({
      rating: 5,
      content: '',
      pros: '',
      cons: '',
      teachingQuality: 5,
      facilities: 5,
      curriculum: 5,
      communication: 5
    });
  };

  const saveEditedReview = async (reviewId: string) => {
    const averageRating = Math.round((reviewForm.teachingQuality + reviewForm.facilities + reviewForm.curriculum + reviewForm.communication) / 4 * 10) / 10;

    const { error } = await supabase
      .from('reviews')
      .update({
        rating: averageRating,
        content: reviewForm.content,
        pros: reviewForm.pros.split(',').map(p => p.trim()).filter(p => p),
        cons: reviewForm.cons.split(',').map(c => c.trim()).filter(c => c),
        teaching_quality: reviewForm.teachingQuality,
        facilities: reviewForm.facilities,
        curriculum: reviewForm.curriculum,
        communication: reviewForm.communication
      })
      .eq('id', reviewId);

    if (error) {
      console.error('Error updating review:', error);
      alert('리뷰 수정에 실패했습니다.');
      return;
    }

    await loadReviewsFromSupabase();
    window.dispatchEvent(new CustomEvent('reviewsUpdated'));
    setEditingReviewId(null);
    cancelEditingReview();
    alert('리뷰가 성공적으로 수정되었습니다!');
  };

  const deleteReview = async (reviewId: string) => {
    if (window.confirm('정말로 이 리뷰를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', reviewId);

      if (error) {
        console.error('Error deleting review:', error);
        alert('리뷰 삭제에 실패했습니다.');
        return;
      }

      await loadReviewsFromSupabase();
      window.dispatchEvent(new CustomEvent('reviewsUpdated'));
      alert('리뷰가 성공적으로 삭제되었습니다!');
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert('리뷰를 작성하려면 로그인이 필요합니다.');
      return;
    }

    if (editingReviewId) {
      await saveEditedReview(editingReviewId);
      return;
    }

    const averageRating = Math.round((reviewForm.teachingQuality + reviewForm.facilities + reviewForm.curriculum + reviewForm.communication) / 4 * 10) / 10;

    const { error } = await supabase
      .from('reviews')
      .insert({
        academy_id: academyId,
        user_id: user.id,
        rating: averageRating,
        content: reviewForm.content,
        pros: reviewForm.pros.split(',').map(p => p.trim()).filter(p => p),
        cons: reviewForm.cons.split(',').map(c => c.trim()).filter(c => c),
        teaching_quality: reviewForm.teachingQuality,
        facilities: reviewForm.facilities,
        curriculum: reviewForm.curriculum,
        communication: reviewForm.communication,
        verified: true
      });

    if (error) {
      console.error('Error creating review:', error);
      alert('리뷰 등록에 실패했습니다.');
      return;
    }

    await loadReviewsFromSupabase();
    window.dispatchEvent(new CustomEvent('reviewsUpdated'));

    alert('리뷰가 성공적으로 등록되었습니다!');
    setShowReviewForm(false);
    setReviewForm({
      rating: 5,
      content: '',
      pros: '',
      cons: '',
      teachingQuality: 5,
      facilities: 5,
      curriculum: 5,
      communication: 5
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getAverageRating = (review: any) => {
    return Math.round((review.teachingQuality + review.facilities + review.curriculum + review.communication) / 4 * 10) / 10;
  };

  return (
    <div className="space-y-8">
      {/* Reviews Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900">학부모 리뷰</h3>
          {user?.userType === 'parent' && (
            <Button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="bg-primary-500 hover:bg-primary-600"
            >
              리뷰 작성하기
            </Button>
          )}
        </div>

        {/* Review Form */}
        {showReviewForm && (
          <Card className="p-6 mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-4">리뷰 작성</h4>
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  전체 평점 (평가 항목의 평균)
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <div
                      key={star}
                      className="focus:outline-none"
                    >
                      <Star
                        size={24}
                        className={`${
                          star <= Math.round((reviewForm.teachingQuality + reviewForm.facilities + reviewForm.curriculum + reviewForm.communication) / 4)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    </div>
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {Math.round((reviewForm.teachingQuality + reviewForm.facilities + reviewForm.curriculum + reviewForm.communication) / 4 * 10) / 10}점
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    교육 품질
                  </label>
                  <select
                    value={reviewForm.teachingQuality}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, teachingQuality: Number(e.target.value) }))}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num}점</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    시설
                  </label>
                  <select
                    value={reviewForm.facilities}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, facilities: Number(e.target.value) }))}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num}점</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    커리큘럼
                  </label>
                  <select
                    value={reviewForm.curriculum}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, curriculum: Number(e.target.value) }))}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num}점</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    소통
                  </label>
                  <select
                    value={reviewForm.communication}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, communication: Number(e.target.value) }))}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num}점</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  상세 리뷰
                </label>
                <textarea
                  required
                  rows={4}
                  value={reviewForm.content}
                  onChange={(e) => setReviewForm(prev => ({ ...prev, content: e.target.value }))}
                  className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                  placeholder="학원에 대한 솔직한 후기를 작성해주세요..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    장점 (쉼표로 구분)
                  </label>
                  <input
                    type="text"
                    value={reviewForm.pros}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, pros: e.target.value }))}
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                    placeholder="친절한 선생님, 체계적인 수업..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    단점 (쉼표로 구분)
                  </label>
                  <input
                    type="text"
                    value={reviewForm.cons}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, cons: e.target.value }))}
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                    placeholder="주차 공간 부족, 수업료 비쌈..."
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowReviewForm(false)}
                >
                  취소
                </Button>
                <Button type="submit">리뷰 등록</Button>
              </div>
            </form>
          </Card>
        )}

        {/* Reviews List */}
        <div className="space-y-4">
          {academyReviews.length === 0 ? (
            <Card className="p-6 text-center">
              <p className="text-gray-600">아직 등록된 리뷰가 없습니다.</p>
              {user?.userType === 'parent' && (
                <p className="text-sm text-gray-500 mt-2">
                  첫 번째 리뷰를 작성해보세요!
                </p>
              )}
            </Card>
          ) : (
            academyReviews.map((review) => (
              <React.Fragment key={review.id}>
                <Card className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-primary-600 font-medium">
                        {review.userName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{review.userName}</h4>
                      <p className="text-sm text-gray-500">{formatDate(review.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Rating value={getAverageRating(review)} />
                    {user?.userType === 'admin' && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEditingReview(review)}
                          className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                        >
                          <Edit size={14} className="mr-1" />
                          수정
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteReview(review.id)}
                          className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <Trash2 size={14} className="mr-1" />
                          삭제
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {editingReviewId === review.id ? (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        전체 평점 (평가 항목의 평균)
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <div
                            key={star}
                            className="focus:outline-none"
                          >
                            <Star
                              size={24}
                              className={`${
                                star <= Math.round((reviewForm.teachingQuality + reviewForm.facilities + reviewForm.curriculum + reviewForm.communication) / 4)
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          </div>
                        ))}
                        <span className="ml-2 text-sm text-gray-600">
                          {Math.round((reviewForm.teachingQuality + reviewForm.facilities + reviewForm.curriculum + reviewForm.communication) / 4 * 10) / 10}점
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          교육 품질
                        </label>
                        <select
                          value={reviewForm.teachingQuality}
                          onChange={(e) => setReviewForm(prev => ({ ...prev, teachingQuality: Number(e.target.value) }))}
                          className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        >
                          {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num}>{num}점</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          시설
                        </label>
                        <select
                          value={reviewForm.facilities}
                          onChange={(e) => setReviewForm(prev => ({ ...prev, facilities: Number(e.target.value) }))}
                          className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        >
                          {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num}>{num}점</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          커리큘럼
                        </label>
                        <select
                          value={reviewForm.curriculum}
                          onChange={(e) => setReviewForm(prev => ({ ...prev, curriculum: Number(e.target.value) }))}
                          className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        >
                          {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num}>{num}점</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          소통
                        </label>
                        <select
                          value={reviewForm.communication}
                          onChange={(e) => setReviewForm(prev => ({ ...prev, communication: Number(e.target.value) }))}
                          className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        >
                          {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num}>{num}점</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        상세 리뷰
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={reviewForm.content}
                        onChange={(e) => setReviewForm(prev => ({ ...prev, content: e.target.value }))}
                        className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        placeholder="학원에 대한 솔직한 후기를 작성해주세요..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          장점 (쉼표로 구분)
                        </label>
                        <input
                          type="text"
                          value={reviewForm.pros}
                          onChange={(e) => setReviewForm(prev => ({ ...prev, pros: e.target.value }))}
                          className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                          placeholder="친절한 선생님, 체계적인 수업..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          단점 (쉼표로 구분)
                        </label>
                        <input
                          type="text"
                          value={reviewForm.cons}
                          onChange={(e) => setReviewForm(prev => ({ ...prev, cons: e.target.value }))}
                          className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                          placeholder="주차 공간 부족, 수업료 비쌈..."
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={cancelEditingReview}
                      >
                        <X size={16} className="mr-1" />
                        취소
                      </Button>
                      <Button type="submit" className="bg-blue-500 hover:bg-blue-600">
                        <Save size={16} className="mr-1" />
                        저장
                      </Button>
                    </div>
                  </form>
                ) : (
                  <>
                <p className="text-gray-700 mb-4">{review.content}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">교육 품질:</span>
                    <Rating value={review.teachingQuality} size="sm" showValue={false} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">시설:</span>
                    <Rating value={review.facilities} size="sm" showValue={false} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">커리큘럼:</span>
                    <Rating value={review.curriculum} size="sm" showValue={false} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">소통:</span>
                    <Rating value={review.communication} size="sm" showValue={false} />
                  </div>
                </div>

                {(review.pros.length > 0 || review.cons.length > 0) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                    {review.pros.length > 0 && (
                      <div>
                        <div className="flex items-center mb-2">
                          <ThumbsUp size={16} className="text-green-500 mr-2" />
                          <span className="text-sm font-medium text-gray-700">장점</span>
                        </div>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {review.pros.map((pro, index) => (
                            <li key={index}>• {pro}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {review.cons.length > 0 && (
                      <div>
                        <div className="flex items-center mb-2">
                          <ThumbsDown size={16} className="text-red-500 mr-2" />
                          <span className="text-sm font-medium text-gray-700">단점</span>
                        </div>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {review.cons.map((con, index) => (
                            <li key={index}>• {con}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
                  </>
                )}
              </Card>

                {/* Comments Section */}
                <div className="ml-8 mt-4 space-y-3">
                  {getReviewComments(review.id).map((comment) => (
                    <div key={comment.id} className="bg-gray-50 rounded-lg p-4 border-l-4 border-primary-200">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                            <span className="text-primary-600 font-medium text-sm">
                              {comment.userName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <h5 className="font-medium text-gray-900 text-sm">{comment.userName}</h5>
                            <p className="text-xs text-gray-500">{formatDate(comment.createdAt)}</p>
                          </div>
                        </div>
                        {(user?.userType === 'admin' || comment.userId === user?.id) && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteComment(comment.id)}
                            className="flex items-center text-red-600 border-red-300 hover:bg-red-50 text-xs px-2 py-1"
                          >
                            <Trash2 size={12} className="mr-1" />
                            삭제
                          </Button>
                        )}
                      </div>
                      <p className="text-gray-700 text-sm">{comment.content}</p>
                    </div>
                  ))}

                  {/* Add Comment Form */}
                  {showCommentForm === review.id ? (
                    <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-primary-200">
                      <textarea
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="댓글을 입력하세요..."
                        className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 text-sm"
                        rows={3}
                      />
                      <div className="flex justify-end gap-2 mt-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setShowCommentForm(null);
                            setCommentText('');
                          }}
                        >
                          취소
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleAddComment(review.id)}
                          className="bg-primary-500 hover:bg-primary-600"
                        >
                          댓글 작성
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-start">
                      <Button
                        variant="text"
                        size="sm"
                        onClick={() => setShowCommentForm(review.id)}
                        className="text-primary-600 hover:text-primary-700 text-sm"
                      >
                        💬 댓글 작성
                      </Button>
                    </div>
                  )}
                </div>
              </React.Fragment>
            ))
          )}
        </div>
      </div>


      {/* Login Prompt for Non-logged Users */}
      {!user && (
        <Card className="p-6 text-center bg-gray-50">
          <p className="text-gray-600 mb-4">
            리뷰를 작성하려면 로그인이 필요합니다.
          </p>
          <p className="text-sm text-gray-500">
            학부모 계정으로 로그인하여 다른 학부모들과 소중한 리뷰를 공유해보세요.
          </p>
        </Card>
      )}
    </div>
  );
};

export default ReviewSection;