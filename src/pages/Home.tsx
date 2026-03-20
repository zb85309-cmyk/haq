import React, { useState } from 'react';
import { Download, Link as LinkIcon, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface VideoData {
  title: string;
  cover: string;
  play: string;
  wmplay: string;
  author: {
    nickname: string;
    unique_id: string;
    avatar: string;
  };
}

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<VideoData | null>(null);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Using tikwm.com public API for demonstration
      // Note: In a production app, you might want to use a more robust or private API
      const response = await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`);
      const data = await response.json();

      if (data.code === 0) {
        setResult(data.data);
      } else {
        setError(data.msg || 'Invalid TikTok URL or video not found.');
      }
    } catch (err) {
      setError('Failed to fetch video. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 text-zinc-900">
          TikTok Video <span className="text-rose-600">Downloader</span>
        </h1>
        <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
          Download TikTok videos without watermark for free. Fast, easy, and high quality.
        </p>
      </motion.div>

      <div className="bg-white rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-100 p-6 md:p-8 mb-12">
        <form onSubmit={handleDownload} className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <LinkIcon className="h-5 w-5 text-zinc-400" />
            </div>
            <input
              type="text"
              placeholder="Paste TikTok link here..."
              className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-zinc-900"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-rose-600 hover:bg-rose-700 disabled:bg-rose-400 text-white font-bold py-4 px-8 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-200"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Download className="h-5 w-5" />
            )}
            {loading ? 'Processing...' : 'Download'}
          </button>
        </form>

        {error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl flex items-center gap-3"
          >
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </motion.div>
        )}
      </div>

      {result && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid md:grid-cols-2 gap-8 bg-white rounded-3xl shadow-xl border border-zinc-100 p-6 md:p-8"
        >
          <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-zinc-900 group">
            <img 
              src={result.cover} 
              alt={result.title} 
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <CheckCircle2 className="h-16 w-16 text-white opacity-50" />
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={result.author.avatar} 
                  alt={result.author.nickname} 
                  className="h-12 w-12 rounded-full border-2 border-rose-100"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="font-bold text-zinc-900">{result.author.nickname}</h3>
                  <p className="text-sm text-zinc-500">@{result.author.unique_id}</p>
                </div>
              </div>
              <p className="text-zinc-700 line-clamp-3 leading-relaxed">
                {result.title || 'No description available.'}
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={result.play}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-zinc-900 hover:bg-black text-white font-bold py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                <Download className="h-5 w-5" />
                Download (No Watermark)
              </a>
              <a
                href={result.wmplay}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-bold py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                <Download className="h-5 w-5" />
                Download (With Watermark)
              </a>
            </div>
          </div>
        </motion.div>
      )}

      {/* SEO Content Section */}
      <div className="mt-20 space-y-12">
        <section>
          <h2 className="text-3xl font-bold text-zinc-900 mb-6">How to download TikTok videos?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Copy Link', desc: 'Open TikTok app or website, find the video and copy its share link.' },
              { step: '02', title: 'Paste Link', desc: 'Paste the link into the input field at the top of this page.' },
              { step: '03', title: 'Download', desc: 'Click the download button and choose your preferred quality.' }
            ].map((item) => (
              <div key={item.step} className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                <span className="text-4xl font-black text-rose-100 block mb-4">{item.step}</span>
                <h3 className="text-xl font-bold text-zinc-900 mb-2">{item.title}</h3>
                <p className="text-zinc-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="prose prose-zinc max-w-none">
          <h2 className="text-3xl font-bold text-zinc-900 mb-6">Best TikTok Downloader Without Watermark</h2>
          <p className="text-zinc-600 leading-relaxed text-lg">
            TokSave is one of the best TikTok Downloaders available online to download TikTok videos without watermark. 
            You do not need to install any software on your computer or mobile phone; all that you need is a TikTok video link, 
            and all the processing is done on our side so you can be one click away from downloading videos to your devices.
          </p>
          <ul className="grid md:grid-cols-2 gap-4 mt-8 list-none p-0">
            {[
              'No watermark for better quality',
              'Download TikTok videos on any device',
              'Always free and unlimited',
              'Fast and secure processing'
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 bg-white p-4 rounded-xl border border-zinc-100 shadow-sm">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span className="font-medium text-zinc-700">{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
