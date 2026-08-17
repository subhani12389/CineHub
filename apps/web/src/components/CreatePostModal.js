import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { X, Image as ImageIcon, Film } from 'lucide-react';
import { apiRequest } from '../api/client';
export const CreatePostModal = ({ isOpen, onClose, onCreated }) => {
    const [content, setContent] = useState('');
    const [mediaUrl, setMediaUrl] = useState('');
    const [hashtags, setHashtags] = useState('');
    const [submitting, setSubmitting] = useState(false);
    if (!isOpen)
        return null;
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim())
            return;
        setSubmitting(true);
        try {
            const parsedTags = hashtags
                ? hashtags.split(',').map(t => t.trim().replace(/^#/, ''))
                : [];
            const media = mediaUrl ? [{ url: mediaUrl, type: 'IMAGE' }] : [];
            const res = await apiRequest('/posts', {
                method: 'POST',
                body: JSON.stringify({
                    content,
                    hashtags: parsedTags,
                    media
                })
            });
            if (res.success) {
                setContent('');
                setMediaUrl('');
                setHashtags('');
                onCreated();
                onClose();
            }
        }
        catch (err) {
            console.error('Create post error:', err);
        }
        finally {
            setSubmitting(false);
        }
    };
    return (_jsx("div", { className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in", children: _jsxs("div", { className: "w-full max-w-xl bg-card border border-cardBorder rounded-2xl shadow-2xl p-6 relative", children: [_jsxs("div", { className: "flex items-center justify-between pb-4 border-b border-cardBorder", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Film, { className: "w-5 h-5 text-gold-400" }), _jsx("h3", { className: "text-base font-bold text-white", children: "Share Cinema Update" })] }), _jsx("button", { onClick: onClose, className: "p-1 text-gray-400 hover:text-white rounded-lg", children: _jsx(X, { className: "w-5 h-5" }) })] }), _jsxs("form", { onSubmit: handleSubmit, className: "mt-4 space-y-4", children: [_jsx("div", { children: _jsx("textarea", { value: content, onChange: (e) => setContent(e.target.value), rows: 4, placeholder: "What behind-the-scenes magic, reel update, or project announcement are you sharing today?", className: "w-full bg-background border border-cardBorder rounded-xl p-3 text-sm text-white focus:outline-none focus:border-gold-500/50 resize-none font-sans", required: true }) }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Image / Media URL (Optional)" }), _jsxs("div", { className: "flex items-center gap-2 bg-background border border-cardBorder rounded-xl px-3 py-2", children: [_jsx(ImageIcon, { className: "w-4 h-4 text-gold-400" }), _jsx("input", { type: "url", value: mediaUrl, onChange: (e) => setMediaUrl(e.target.value), placeholder: "https://images.unsplash.com/... or media link", className: "w-full bg-transparent text-xs text-white focus:outline-none" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-400 mb-1", children: "Hashtags (Comma separated)" }), _jsx("input", { type: "text", value: hashtags, onChange: (e) => setHashtags(e.target.value), placeholder: "BehindTheScenes, Cinematography, FilmProject", className: "w-full bg-background border border-cardBorder rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50" })] }), _jsxs("div", { className: "flex justify-end gap-3 pt-4 border-t border-cardBorder", children: [_jsx("button", { type: "button", onClick: onClose, className: "px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-white transition-colors", children: "Cancel" }), _jsx("button", { type: "submit", disabled: submitting, className: "px-5 py-2 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-500 hover:from-yellow-400 hover:to-gold-500 transition-all shadow-md", children: submitting ? 'Publishing...' : 'Publish Update' })] })] })] }) }));
};
