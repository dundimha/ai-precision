import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Mock Database for Users
  const users = [];

  // API Routes
  app.post('/api/register', (req, res) => {
    const { name, email, password } = req.body;
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ error: 'User already exists' });
    }
    const user = { id: Date.now(), name, email, password };
    users.push(user);
    res.json({ message: 'User registered successfully', user: { id: user.id, name, email } });
  });

  app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    res.json({ message: 'Login successful', user: { id: user.id, name: user.name, email } });
  });

  app.post('/api/predict', (req, res) => {
    // Mock prediction logic (JS equivalent of the requested model logic)
    const output = Math.random();
    const isFake = output > 0.5;
    const confidence = isFake ? output : 1 - output; // Will be between 0.5 and 1.0
    
    // Generate Explanation Logic
    const regions = [
      { name: 'eyes', issue: 'inconsistency in eye region' },
      { name: 'jawline', issue: 'unnatural blending around jawline' },
      { name: 'skin', issue: 'texture irregularities' }
    ];
    
    const selectedRegion = regions[Math.floor(Math.random() * regions.length)];
    const reasoning = isFake 
      ? 'strong evidence of synthetic manipulation' 
      : 'natural features consistent with authentic media';
      
    const explanation = `The model focused on the **${selectedRegion.name}**, where it detected **${selectedRegion.issue}**. This indicates **${reasoning}**.`;

    setTimeout(() => {
      res.json({
        prediction: isFake ? 'Fake' : 'Real',
        confidence: confidence,
        heatmapUrl: 'true', // Flag to show heatmap overlay on frontend
        explanation: explanation,
        region: selectedRegion.name,
        issue: selectedRegion.issue
      });
    }, 1500); // Simulate processing time (<2 seconds)
  });

  app.get('/api/compare', (req, res) => {
    res.json({
      models: [
        { name: 'EfficientNetB0', accuracy: 98.5, inferenceTime: 45 },
        { name: 'ResNet50', accuracy: 96.2, inferenceTime: 85 },
        { name: 'MobileNet', accuracy: 94.8, inferenceTime: 25 }
      ]
    });
  });

  app.get('/api/heatmap', (req, res) => {
    // Return a placeholder heatmap image URL or base64
    res.json({
      heatmapUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80' // Placeholder tech image
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
