import React, { useState, useRef, useEffect } from 'react';
import { uploadProfileImage, deleteProfileImage } from '../services/userApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

const ProfileImageUploader = ({ size = 112 }) => {
    const { user, updateUser } = useAuth();
    const [preview, setPreview] = useState(user?.profileImage || user?.avatar || '');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
        setPreview(user?.profileImage || user?.avatar || '');
    }, [user]);

    const onSelectFile = (f) => {
        if (!f) return;
        const allowed = ['image/jpeg', 'image/png', 'image/jpg'];
        if (!allowed.includes(f.type)) return toast.error('Only JPG/PNG allowed');
        if (f.size > 2 * 1024 * 1024) return toast.error('Max file size 2MB');
        setFile(f);
        setPreview(URL.createObjectURL(f));
    };

    const handleChoose = () => inputRef.current?.click();

    const handleUpload = async () => {
        if (!file) return toast.error('No file selected');
        setLoading(true);
        try {
            const fd = new FormData();
            fd.append('image', file);
            const data = await uploadProfileImage(fd);
            updateUser(data.user);
            toast.success('Profile image updated');
            setFile(null);
        } catch (e) {
            console.error(e);
            toast.error(e.response?.data?.error || 'Upload failed');
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async () => {
        if (!confirm('Remove your profile photo?')) return;
        setLoading(true);
        try {
            const data = await deleteProfileImage();
            updateUser(data.user);
            toast.success('Profile image removed');
            setFile(null);
        } catch (e) {
            console.error(e);
            toast.error('Failed to remove image');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative">
                <div style={{ width: size, height: size }} className="rounded-full overflow-hidden bg-slate-100 flex items-center justify-center border-4 border-white shadow">
                    {preview ? (
                        <img src={preview} alt="profile" className="object-cover w-full h-full" />
                    ) : (
                        <div className="text-3xl font-bold text-slate-400">{(user?.name && user.name.charAt(0)) || 'U'}</div>
                    )}
                </div>

                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition rounded-full">
                    <button
                        onClick={handleChoose}
                        className="bg-white p-3 rounded-full shadow-lg"
                    >
                        <svg
                            className="w-6 h-6 text-gray-800"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M16 3v4M8 3v4m8 9a4 4 0 11-8 0 4 4 0 018 0z"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => onSelectFile(e.target.files?.[0])} />

            <div className="flex items-center gap-2">
                <button onClick={handleUpload} disabled={!file || loading} className="btn-primary px-4 py-2 disabled:opacity-60">
                    {loading ? 'Uploading...' : file ? 'Upload' : 'Upload New'}
                </button>
                <button onClick={handleRemove} disabled={loading || !(user?.profileImage || user?.avatar)} className="btn-secondary px-4 py-2 disabled:opacity-60">
                    Remove
                </button>
            </div>
        </div>
    );
};

export default ProfileImageUploader;
