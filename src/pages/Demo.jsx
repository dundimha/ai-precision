import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UploadCloud, Image as ImageIcon, Loader2, AlertCircle, CheckCircle2, X, Info, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Demo() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      handleFileSelect(droppedFile);
    }
  }, []);

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(selectedFile);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    
    setLoading(true);
    try {
      // Simulate API call
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: 'base64_placeholder' })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const clearSelection = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Demo Banner */}
      <div className="mb-8 bg-blue-500/10 border border-blue-500/30 rounded-2xl p-4 flex items-start sm:items-center gap-4">
        <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 shrink-0">
          <Info className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h3 className="text-blue-400 font-semibold">You are in Demo Mode</h3>
          <p className="text-sm text-blue-300/80">Upload an image to test the detection engine. Results are not saved. Create an account for full access to history and advanced models.</p>
        </div>
        <Link to="/register" className="hidden sm:inline-flex px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap">
          Create Account
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Deepfake Detection Demo</h1>
        <p className="text-gray-400">Upload an image to detect potential deepfakes using EfficientNetB0.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <UploadCloud className="w-5 h-5 text-blue-400" /> Upload Media
          </h2>
          
          {!preview ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                isDragging ? 'border-purple-500 bg-purple-500/10' : 'border-white/20 hover:border-white/40 hover:bg-white/5'
              }`}
            >
              <div className="inline-flex p-4 rounded-full bg-white/5 mb-4">
                <ImageIcon className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-lg font-medium text-white mb-2">Drag & drop your image here</p>
              <p className="text-sm text-gray-400 mb-6">Supports JPG, PNG, WEBP up to 10MB</p>
              
              <label className="cursor-pointer inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-xl text-white bg-white/10 hover:bg-white/20 transition-colors">
                Browse Files
                <input 
                  type="file" 
                  className="hidden" 
                  accept="image/*"
                  onChange={(e) => e.target.files[0] && handleFileSelect(e.target.files[0])}
                />
              </label>
            </div>
          ) : (
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/50">
              <img src={preview} alt="Preview" className="w-full h-auto max-h-[400px] object-contain" />
              <button 
                onClick={clearSelection}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-red-500/80 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {preview && !result && (
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full mt-6 flex items-center justify-center py-4 px-4 border border-transparent rounded-xl text-base font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 focus:ring-offset-[#0a0a0f] transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)] disabled:opacity-50"
            >
              {loading ? (
                <><Loader2 className="animate-spin mr-2 w-5 h-5" /> Processing...</>
              ) : (
                'Predict'
              )}
            </button>
          )}
        </div>

        {/* Results Section */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm flex flex-col">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-purple-400" /> Analysis Results
          </h2>

          <AnimatePresence mode="wait">
            {!result && !loading ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center text-gray-500 min-h-[300px]"
              >
                <AlertCircle className="w-16 h-16 mb-4 opacity-20" />
                <p>Upload an image and click Predict to see results here.</p>
              </motion.div>
            ) : loading ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center min-h-[300px]"
              >
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 border-t-2 border-purple-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-2 border-r-2 border-blue-500 rounded-full animate-spin animation-delay-150"></div>
                  <div className="absolute inset-4 border-b-2 border-pink-500 rounded-full animate-spin animation-delay-300"></div>
                </div>
                <p className="text-lg text-white font-medium animate-pulse">Running Prediction...</p>
                <p className="text-sm text-gray-400 mt-2">Extracting features and analyzing artifacts</p>
              </motion.div>
            ) : result ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col"
              >
                <div className={`p-6 rounded-2xl border ${result.prediction === 'Fake' ? 'bg-red-500/10 border-red-500/30' : 'bg-green-500/10 border-green-500/30'} mb-6`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-300 uppercase tracking-wider">Prediction</span>
                    {result.prediction === 'Fake' ? (
                      <span className="flex items-center text-red-400 font-bold text-lg">🔴 Fake Image</span>
                    ) : (
                      <span className="flex items-center text-green-400 font-bold text-lg">🟢 Real Image</span>
                    )}
                  </div>
                  
                  <div className="mb-2 flex justify-between items-end">
                    <span className="text-4xl font-extrabold text-white">{(result.confidence * 100).toFixed(1)}%</span>
                    <span className="text-sm text-gray-400 mb-1">Confidence Score</span>
                  </div>
                  
                  <div className="w-full bg-black/50 rounded-full h-2 mt-4 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} animate={{ width: `${result.confidence * 100}%` }} transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${result.prediction === 'Fake' ? 'bg-red-500' : 'bg-green-500'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-sm text-gray-400 mb-1">Model Used</div>
                    <div className="font-semibold text-white">EfficientNetB0</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-sm text-gray-400 mb-1">Inference Time</div>
                    <div className="font-semibold text-white">{(Math.random() * 1.5 + 0.5).toFixed(2)}s</div>
                  </div>
                </div>

                {/* Heatmap & Explanation */}
                <div className="mt-2 space-y-4 mb-6">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Target className="w-5 h-5 text-pink-400" /> AI Explanation
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Original</div>
                      <div className="aspect-square rounded-xl overflow-hidden bg-black/50 border border-white/10">
                        <img src={preview} alt="Original" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Grad-CAM Heatmap</div>
                      <div className="aspect-square rounded-xl overflow-hidden bg-black/50 border border-white/10 relative">
                        <img src={preview} alt="Base" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-tr from-red-500/40 via-yellow-500/40 to-transparent mix-blend-overlay" />
                      </div>
                    </div>
                  </div>

                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white/5 border border-white/10 rounded-xl p-4"
                  >
                    <p 
                      className="text-sm text-gray-300 leading-relaxed mb-3" 
                      dangerouslySetInnerHTML={{ __html: result.explanation.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }} 
                    />
                    
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2 text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                        <span>Region detected: <strong className="text-white capitalize">{result.region}</strong></span>
                      </li>
                      <li className="flex items-center gap-2 text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                        <span>Type of inconsistency: <strong className="text-white">{result.issue}</strong></span>
                      </li>
                    </ul>
                  </motion.div>
                </div>

                <button 
                  onClick={() => navigate('/results')}
                  className="mt-auto w-full py-3 px-4 border border-white/20 rounded-xl text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  View Detailed Analysis & Heatmaps
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
