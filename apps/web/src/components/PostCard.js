import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { Heart, MessageCircle, Bookmark, Share2, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../api/client';
export const PostCard = ({ post: initialPost }) => {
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
        }
        catch (err) {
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
        }
        catch (err) {
            console.error('Save error:', err);
        }
    };
    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim())
            return;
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
        }
        catch (err) {
            console.error('Comment error:', err);
        }
        finally {
            setSubmittingComment(false);
        }
    };
    return (_jsxs("article", { className: "glass-card rounded-2xl p-5 border border-cardBorder mb-6 shadow-xl transition-all", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: post.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100', alt: post.authorName, className: "w-11 h-11 rounded-full object-cover border-2 border-gold-500/50 shadow-md" }), _jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-1.5", children: [_jsx("h3", { className: "text-sm font-bold text-white hover:text-gold-400 transition-colors cursor-pointer", children: post.authorName }), _jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-gold-400 fill-gold-400/20" })] }), _jsx("p", { className: "text-xs text-gold-400 font-medium", children: post.authorRole || 'Cinema Professional' })] })] }), _jsx("span", { className: "text-[11px] text-gray-400 font-sans", children: new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) })] }), _jsx("p", { className: "text-sm text-gray-200 leading-relaxed mb-4 whitespace-pre-line font-sans", children: post.content }), post.media && post.media.length > 0 && (_jsx("div", { className: "rounded-xl overflow-hidden mb-4 border border-cardBorder/60 max-h-[420px] bg-black flex items-center justify-center", children: post.media[0].type === 'IMAGE' ? (_jsx("img", { src: post.media[0].url, alt: "Post Media", className: "w-full h-full object-cover max-h-[420px]" })) : (_jsx("video", { src: post.media[0].url, controls: true, className: "w-full max-h-[420px]" })) })), _jsxs("div", { className: "flex items-center justify-between pt-3 border-t border-cardBorder/60 text-xs text-gray-400", children: [_jsxs("div", { className: "flex items-center gap-6", children: [_jsxs("button", { onClick: handleLike, className: `flex items-center gap-1.5 transition-colors ${post.isLiked ? 'text-red-500 font-bold' : 'hover:text-red-400'}`, children: [_jsx(Heart, { className: `w-4 h-4 ${post.isLiked ? 'fill-red-500' : ''}` }), _jsx("span", { children: post.likesCount })] }), _jsxs("button", { onClick: () => setShowComments(!showComments), className: "flex items-center gap-1.5 hover:text-gold-400 transition-colors", children: [_jsx(MessageCircle, { className: "w-4 h-4" }), _jsx("span", { children: post.commentsCount })] }), _jsxs("button", { onClick: handleSave, className: `flex items-center gap-1.5 transition-colors ${post.isSaved ? 'text-gold-400 font-bold' : 'hover:text-gold-400'}`, children: [_jsx(Bookmark, { className: `w-4 h-4 ${post.isSaved ? 'fill-gold-400' : ''}` }), _jsx("span", { children: post.isSaved ? 'Saved' : 'Save' })] })] }), _jsx("button", { className: "hover:text-white transition-colors", children: _jsx(Share2, { className: "w-4 h-4" }) })] }), showComments && (_jsxs("div", { className: "mt-4 pt-4 border-t border-cardBorder/40 space-y-3 animate-in fade-in", children: [post.comments && post.comments.length > 0 ? (_jsx("div", { className: "space-y-2 max-h-48 overflow-y-auto pr-1", children: post.comments.map((c) => (_jsxs("div", { className: "bg-cardHover p-2.5 rounded-xl border border-cardBorder/40 text-xs", children: [_jsxs("span", { className: "font-bold text-gold-400 mr-2", children: [c.authorName, ":"] }), _jsx("span", { className: "text-gray-200", children: c.content })] }, c.id))) })) : (_jsx("p", { className: "text-xs text-gray-500 text-center py-2", children: "No comments yet. Be the first!" })), _jsxs("form", { onSubmit: handleAddComment, className: "flex gap-2", children: [_jsx("input", { type: "text", value: commentText, onChange: (e) => setCommentText(e.target.value), placeholder: "Write a comment...", className: "flex-1 bg-background border border-cardBorder rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-gold-500/50" }), _jsx("button", { type: "submit", disabled: submittingComment, className: "px-3 py-1.5 bg-gold-500 hover:bg-gold-400 text-black font-bold rounded-lg text-xs transition-colors", children: "Post" })] })] }))] }));
};
