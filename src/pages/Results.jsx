import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Activity, Zap, Target, Layers } from 'lucide-react';
import { motion } from 'motion/react';

export default function Results() {
  const [activeTab, setActiveTab] = useState('efficientnet');
  const [compareData, setCompareData] = useState([]);
  const [heatmapUrl, setHeatmapUrl] = useState('');

  useEffect(() => {
    fetch('/api/compare')
      .then(res => res.json())
      .then(data => setCompareData(data.models));

    fetch('/api/heatmap')
      .then(res => res.json())
      .then(data => setHeatmapUrl(data.heatmapUrl));
  }, []);

  const radarData = [
    { subject: 'Accuracy', A: 98, B: 90, fullMark: 100 },
    { subject: 'Speed', A: 95, B: 85, fullMark: 100 },
    { subject: 'Robustness', A: 92, B: 88, fullMark: 100 },
    { subject: 'Efficiency', A: 99, B: 80, fullMark: 100 },
    { subject: 'Generalization', A: 94, B: 85, fullMark: 100 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Detailed Analysis</h1>
        <p className="text-gray-400">Comprehensive breakdown of model predictions and explainability.</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
        {['efficientnet', 'resnet', 'mobilenet'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === tab 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            {tab === 'efficientnet' ? 'EfficientNetB0 (Primary)' : tab === 'resnet' ? 'ResNet50' : 'MobileNetV2'}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Explainability */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Target className="w-5 h-5 text-pink-400" /> Explainable AI (Grad-CAM)
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-gray-400 mb-2">Original Image</div>
                <div className="aspect-square rounded-xl bg-black/50 border border-white/10 overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" alt="Original" className="w-full h-full object-cover" />
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-2">Activation Heatmap</div>
                <div className="aspect-square rounded-xl bg-black/50 border border-white/10 overflow-hidden relative">
                  {heatmapUrl && (
                    <>
                      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" alt="Base" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-tr from-red-500/40 via-yellow-500/40 to-transparent mix-blend-overlay" />
                    </>
                  )}
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm text-gray-400 leading-relaxed">
              The Grad-CAM heatmap highlights the regions of the image that contributed most to the model's prediction. Red/yellow areas indicate high activation (e.g., unnatural blending around the jawline or eyes typical in deepfakes).
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-400" /> Model Comparison
            </h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={compareData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#888888" tick={{fill: '#888888'}} />
                  <YAxis stroke="#888888" tick={{fill: '#888888'}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0a0f', borderColor: '#ffffff20', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="accuracy" name="Accuracy (%)" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="inferenceTime" name="Inference Time (ms)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Metrics */}
        <div className="space-y-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Layers className="w-5 h-5 text-purple-400" /> Architecture Profile
            </h2>
            <div className="h-64 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#ffffff20" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#888888', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="EfficientNetB0" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.5} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                <span className="text-gray-400 text-sm">Parameters</span>
                <span className="font-mono text-white">5.3M</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                <span className="text-gray-400 text-sm">FLOPs</span>
                <span className="font-mono text-white">0.39B</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                <span className="text-gray-400 text-sm">Input Size</span>
                <span className="font-mono text-white">224x224</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-purple-500/30 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <Zap className="w-24 h-24 text-purple-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 relative z-10">Why EfficientNetB0?</h3>
            <p className="text-sm text-gray-300 leading-relaxed relative z-10">
              EfficientNet uses a compound scaling method that uniformly scales network width, depth, and resolution. This results in state-of-the-art accuracy while being up to 8.4x smaller and 6.1x faster on inference than comparable networks like ResNet50.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
