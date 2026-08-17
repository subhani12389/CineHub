import React, { useState } from 'react';
import { Heart, MessageCircle, Bookmark, Share2, Flag, Film, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../api/client';

export interface PostProps {
  post: {
    id: string;
    authorName: string;
    authorUsername?: string;
    authorAvatar?: string;
    authorRole?: string;
    content: string;
    hashtags?: string[];
    media?: Array<{ url: string; type: 'IMAGE' | 'VIDEO' }>;
    likesCount: number;
    commentsCount: number;
    isLiked?: boolean;
    isSaved?: boolean;
    comments?: Array<{ id: string; authorName: string; content: string; createdAt: string }>;
    createdAt: string;
  };
}

export const PostCard: React.FC<PostProps> = ({ post: initialPost }) => {
  const [post, setPost] = useState(initialPost);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  const handleLike = async () => {
    try {
      const res = await apiRequest(`/posts/${post.id}/like`, { method: 'POST' });
      if (res.success) {
        setPost(prev => ({
          ...prev,
          isLiked: res.liked,
          likesCount: res.likesCount
        }));
      }
    } catch (err) {
      console.error('Like error:', err);
    }
  };

  const handleSave = async () => {
    try {
      const res = await apiRequest(`/posts/${post.id}/save`, { method: 'POST' });
      if (res.success) {
        setPost(prev => ({
          ...prev,
          isSaved: res.saved
        }));
      }
    } catch (err) {
      console.error('Save error:', err);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmittingComment(true);

    try {
      const res = await apiRequest(`/posts/${post.id}/comments`, {
        method: 'POST',
        body: JSON.stringify({ content: commentText })
      });
      if (res.success && res.comment) {
        setPost(prev => ({
          ...prev,
          commentsCount: prev.commentsCount + 1,
          comments: [...(prev.comments || []), res.comment]
        }));
        setCommentText('');
      }
    } catch (err) {
      console.error('Comment error:', err);
    } finally {
      setSubmittingComment(false);
    }
  };

  return (
    <article className="glass-card rounded-2xl p-5 border border-cardBorder mb-6 shadow-xl transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <img
            src={post.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
            alt={post.authorName}
            className="w-11 h-11 rounded-full object-cover border-2 border-gold-500/50 shadow-md"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-bold text-white hover:text-gold-400 transition-colors cursor-pointer">
                {post.authorName}
              </h3>
              <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 fill-gold-400/20" />
            </div>
            <p className="text-xs text-gold-400 font-medium">{post.authorRole || 'Cinema Professional'}</p>
          </div>
        </div>
        <span className="text-[11px] text-gray-400 font-sans">
          {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </span>
      </div>

      {/* Content Text */}
      <p className="text-sm text-gray-200 leading-relaxed mb-4 whitespace-pre-line font-sans">
        {post.content}
      </p>

      {/* Media Gallery */}
      {post.media && post.media.length > 0 && (
        <div className="rounded-xl overflow-hidden mb-4 border border-cardBorder/60 max-h-[420px] bg-black flex items-center justify-center">
          {post.media[0].type === 'IMAGE' ? (
            <img
              src={post.media[0].url}
              alt="Post Media"
              className="w-full h-full object-cover max-h-[420px]"
            />
          ) : (
            <video src={post.media[0].url} controls className="w-full max-h-[420px]" />
          )}
        </div>
      )}

      {/* Action Bar */}
      <div className="flex items-center justify-between pt-3 border-t border-cardBorder/60 text-xs text-gray-400">
        <div className="flex items-center gap-6">
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 transition-colors ${
              post.isLiked ? 'text-red-500 font-bold' : 'hover:text-red-400'
            }`}
          >
            <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-red-500' : ''}`} />
            <span>{post.likesCount}</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 hover:text-gold-400 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{post.commentsCount}</span>
          </button>

          <button
            onClick={handleSave}
            className={`flex items-center gap-1.5 transition-colors ${
              post.isSaved ? 'text-gold-400 font-bold' : 'hover:text-gold-400'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${post.isSaved ? 'fill-gold-400' : ''}`} />
            <span>{post.isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        <button className="hover:text-white transition-colors">
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Inline Comments Drawer */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-cardBorder/40 space-y-3 animate-in fade-in">
          {post.comments && post.comments.length > 0 ? (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {post.comments.map((c) => (
                <div key={c.id} className="bg-cardHover p-2.5 rounded-xl border border-cardBorder/40 text-xs">
                  <span className="font-bold text-gold-400 mr-2">{c.authorName}:</span>
                  <span className="text-gray-200">{c.content}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500 text-center py-2">No comments yet. Be the first!</p>
          )}

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 bg-background border border-cardBorder rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-gold-500/50"
            />
            <button
              type="submit"
              disabled={submittingComment}
              className="px-3 py-1.5 bg-gold-500 hover:bg-gold-400 text-black font-bold rounded-lg text-xs transition-colors"
            >
              Post
            </button>
          </form>
        </div>
      )}
    </article>
  );
};
