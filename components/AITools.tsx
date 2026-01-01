
import React, { useState, useCallback } from 'react';
import { editImageWithGemini, generateImageWithImagen } from '../services/geminiService';
import type { Translations } from '../types';

interface AIToolsProps {
  t: (key: keyof Translations) => string;
}

const Loader: React.FC = () => (
    <div className="flex justify-center items-center p-4">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
);

const ImageEditor: React.FC<AIToolsProps> = ({ t }) => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('');
    const [editedImage, setEditedImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            setPreview(URL.createObjectURL(file));
            setEditedImage(null);
        }
    };
    
    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/')) {
                setImageFile(file);
                setPreview(URL.createObjectURL(file));
                setEditedImage(null);
            }
        }
    }, []);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleSubmit = async () => {
        if (!imageFile || !prompt) return;
        setLoading(true);
        setError(null);
        setEditedImage(null);
        try {
            const result = await editImageWithGemini(imageFile, prompt);
            setEditedImage(result);
        } catch (err) {
            setError(t('errorOccurred'));
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
             <div 
                onDrop={handleDrop} 
                onDragOver={handleDragOver}
                className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center bg-slate-50 hover:bg-slate-100 transition-colors"
            >
                <input type="file" id="file-upload" className="hidden" accept="image/*" onChange={handleFileChange} />
                <label htmlFor="file-upload" className="cursor-pointer text-blue-600 font-semibold">
                    {t('uploadImage')}
                </label>
                <p className="text-sm text-slate-500 mt-1">{t('orDragDrop')}</p>
            </div>

            {preview && (
                <div className="mt-4">
                    <h3 className="text-lg font-semibold mb-2">{t('originalImage')}</h3>
                    <img src={preview} alt="Preview" className="max-w-full md:max-w-sm mx-auto rounded-lg shadow-md" />
                </div>
            )}
            
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={t('editPrompt')}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                rows={3}
            />
            <button
                onClick={handleSubmit}
                disabled={!imageFile || !prompt || loading}
                className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 transition-colors"
            >
                {loading ? t('generating') : t('generate')}
            </button>
            {loading && <Loader />}
            {error && <p className="text-red-500 text-center">{error}</p>}
            {editedImage && (
                <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-2">{t('editedImage')}</h3>
                    <img src={editedImage} alt="Edited" className="max-w-full md:max-w-sm mx-auto rounded-lg shadow-md" />
                </div>
            )}
        </div>
    );
};

const ImageGenerator: React.FC<AIToolsProps> = ({ t }) => {
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState('1:1');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async () => {
        if (!prompt) return;
        setLoading(true);
        setError(null);
        setGeneratedImage(null);
        try {
            const result = await generateImageWithImagen(prompt, aspectRatio);
            setGeneratedImage(result);
        } catch (err) {
            setError(t('errorOccurred'));
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const aspectRatios = ['1:1', '16:9', '9:16'];

    return (
        <div className="space-y-6">
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={t('generatePrompt')}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                rows={3}
            />
            <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">{t('aspectRatio' as keyof Translations)}</label>
                <div className="flex space-x-2">
                    {aspectRatios.map(ratio => (
                        <button
                            key={ratio}
                            type="button"
                            onClick={() => setAspectRatio(ratio)}
                            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                                aspectRatio === ratio
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                            }`}
                        >
                            {ratio}
                        </button>
                    ))}
                </div>
            </div>
            <button
                onClick={handleSubmit}
                disabled={!prompt || loading}
                className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 transition-colors"
            >
                {loading ? t('generating') : t('generate')}
            </button>
            {loading && <Loader />}
            {error && <p className="text-red-500 text-center">{error}</p>}
            {generatedImage && (
                 <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-2">{t('generatedImage')}</h3>
                    <img src={generatedImage} alt="Generated" className="max-w-full md:max-w-sm mx-auto rounded-lg shadow-md" />
                </div>
            )}
        </div>
    );
};


const AITools: React.FC<AIToolsProps> = ({ t }) => {
    const [activeTab, setActiveTab] = useState<'editor' | 'generator'>('editor');

    return (
        <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8 bg-white rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-center mb-6 text-slate-800">{t('aiImageTools')}</h2>
            <div className="flex justify-center border-b border-slate-200 mb-6">
                <button
                    onClick={() => setActiveTab('editor')}
                    className={`px-4 py-2 font-semibold transition-colors ${activeTab === 'editor' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-blue-500'}`}
                >
                    {t('imageEditor')}
                </button>
                <button
                    onClick={() => setActiveTab('generator')}
                    className={`px-4 py-2 font-semibold transition-colors ${activeTab === 'generator' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-blue-500'}`}
                >
                    {t('imageGenerator')}
                </button>
            </div>
            {activeTab === 'editor' ? <ImageEditor t={t} /> : <ImageGenerator t={t} />}
        </div>
    );
};

export default AITools;
