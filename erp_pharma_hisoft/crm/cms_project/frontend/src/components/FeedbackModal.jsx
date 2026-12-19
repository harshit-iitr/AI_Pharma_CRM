import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { toast } from '../utils/toast';
import { X, Star, CheckCircle2 } from 'lucide-react';

const FeedbackModal = ({ isOpen, onClose, customerId, customerName }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    // Accent color setup
    useEffect(() => {
        const savedAccentColor = localStorage.getItem('accentColor') || '#0d9488';
        document.documentElement.style.setProperty('--accent-primary', savedAccentColor);
        const r = parseInt(savedAccentColor.slice(1, 3), 16);
        const g = parseInt(savedAccentColor.slice(3, 5), 16);
        const b = parseInt(savedAccentColor.slice(5, 7), 16);
        const darkerR = Math.max(0, r - 30);
        const darkerG = Math.max(0, g - 30);
        const darkerB = Math.max(0, b - 30);
        const darkerColor = `#${darkerR.toString(16).padStart(2, '0')}${darkerG.toString(16).padStart(2, '0')}${darkerB.toString(16).padStart(2, '0')}`;
        document.documentElement.style.setProperty('--accent-primary-darker', darkerColor);
        document.documentElement.style.setProperty('--accent-primary-rgb', `${r}, ${g}, ${b}`);

        const handleStorageChange = () => {
            const newAccent = localStorage.getItem('accentColor') || '#0d9488';
            document.documentElement.style.setProperty('--accent-primary', newAccent);
            const rNew = parseInt(newAccent.slice(1, 3), 16);
            const gNew = parseInt(newAccent.slice(3, 5), 16);
            const bNew = parseInt(newAccent.slice(5, 7), 16);
            const darkerRNew = Math.max(0, rNew - 30);
            const darkerGNew = Math.max(0, gNew - 30);
            const darkerBNew = Math.max(0, bNew - 30);
            const darkerColorNew = `#${darkerRNew.toString(16).padStart(2, '0')}${darkerGNew.toString(16).padStart(2, '0')}${darkerBNew.toString(16).padStart(2, '0')}`;
            document.documentElement.style.setProperty('--accent-primary-darker', darkerColorNew);
            document.documentElement.style.setProperty('--accent-primary-rgb', `${rNew}, ${gNew}, ${bNew}`);
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            toast.error("Please select a rating!");
            return;
        }

        setLoading(true);
        try {
            await axios.post('/feedback', {
                customer_id: customerId,
                rating,
                comment
            });
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                onClose();
                setRating(0);
                setComment('');
            }, 2000);
        } catch (error) {
            console.error("Error submitting feedback", error);
            toast.error("Failed to submit feedback. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-colors duration-300">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 w-full max-w-md shadow-xl border border-slate-100 dark:border-slate-800 transform transition-all">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-black text-slate-800 dark:text-white">Customer Feedback</h2>
                    <button 
                        onClick={onClose} 
                        className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-white transition-colors"
                    >
                        <X size={20} strokeWidth={2} />
                    </button>
                </div>

                {success ? (
                    <div className="text-center py-8">
                        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(var(--accent-primary-rgb), 0.1)', color: 'var(--accent-primary)' }}>
                            <CheckCircle2 size={32} />
                        </div>
                        <h3 className="text-lg font-black text-slate-800 dark:text-white">Thank You!</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Your feedback has been submitted.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="mb-6">
                            <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">How was your experience with <b className="text-slate-800 dark:text-white">{customerName}</b>?</p>
                            <div className="flex space-x-2 justify-center">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        className={`text-4xl transition-all transform hover:scale-110 ${
                                            star <= rating ? 'text-amber-400' : 'text-slate-200 dark:text-slate-700'
                                        }`}
                                    >
                                        <Star fill={star <= rating ? 'currentColor' : 'none'} size={36} strokeWidth={star <= rating ? 0 : 1.5} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mb-6">
                            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2 uppercase tracking-widest">Comments (Optional)</label>
                            <textarea
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                className="w-full p-3 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:outline-none transition-all dark:text-white"
                                rows="3"
                                placeholder="Tell us more..."
                                style={{ boxShadow: '0 0 0 2px rgba(var(--accent-primary-rgb), 0.1)', borderColor: 'var(--accent-primary)' }}
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 rounded-2xl font-bold text-white shadow-md active:scale-95 transition-all disabled:opacity-50"
                            style={{ 
                                backgroundImage: `linear-gradient(135deg, var(--accent-primary), var(--accent-primary-darker))`,
                                boxShadow: '0 4px 6px -1px rgba(var(--accent-primary-rgb), 0.2)'
                            }}
                        >
                            {loading ? 'Submitting...' : 'Submit Feedback'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default FeedbackModal;
