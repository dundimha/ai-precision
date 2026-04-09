import { motion } from 'motion/react';
import { Database, Cpu, ShieldCheck, Network } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          The Science Behind <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">DeepShield</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-400"
        >
          We are building the next generation of synthetic media detection to restore trust in digital content.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold">The Deepfake Problem</h2>
          <p className="text-gray-400 leading-relaxed text-lg">
            With the rapid advancement of Generative Adversarial Networks (GANs) and diffusion models, creating highly realistic fake images and videos has become accessible to anyone. This poses a severe threat to identity security, misinformation, and digital trust.
          </p>
          <p className="text-gray-400 leading-relaxed text-lg">
            DeepShield AI was developed as an IIT-level research initiative to combat this threat using state-of-the-art computer vision techniques that can detect the microscopic artifacts left behind by generation algorithms.
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 relative backdrop-blur-sm">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/50 p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">98.5%</div>
                <div className="text-sm text-gray-500">Detection Accuracy</div>
              </div>
              <div className="bg-black/50 p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">0.04s</div>
                <div className="text-sm text-gray-500">Inference Speed</div>
              </div>
              <div className="bg-black/50 p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold text-pink-400 mb-1">1.8M</div>
                <div className="text-sm text-gray-500">Training Images</div>
              </div>
              <div className="bg-black/50 p-6 rounded-2xl text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">4</div>
                <div className="text-sm text-gray-500">Model Architectures</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mb-24">
        <h2 className="text-3xl font-bold text-center mb-12">Methodology & Architecture</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              icon: <Database className="w-6 h-6 text-blue-400" />,
              title: "Dataset",
              desc: "Trained on FaceForensics++, Celeb-DF, and DFDC datasets ensuring high variance and robustness."
            },
            {
              icon: <Network className="w-6 h-6 text-purple-400" />,
              title: "Feature Extraction",
              desc: "Utilizing EfficientNetB0's compound scaling to extract spatial and frequency domain artifacts."
            },
            {
              icon: <Cpu className="w-6 h-6 text-pink-400" />,
              title: "Classification",
              desc: "Dense layers with dropout for binary classification (Real vs Fake) outputting confidence scores."
            },
            {
              icon: <ShieldCheck className="w-6 h-6 text-green-400" />,
              title: "Explainability",
              desc: "Grad-CAM integration to visualize the decision-making process and highlight manipulated regions."
            }
          ].map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="p-3 bg-black/50 rounded-xl inline-block mb-4">{step.icon}</div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
