import { useState } from 'react';
import { Upload, Download, Zap, Cpu, Smartphone } from 'lucide-react';
import OptimizationForm from '../components/optimize/OptimizationForm';
import OptimizationResults from '../components/optimize/OptimizationResults';

export default function OptimizePage() {
  const [optimization, setOptimization] = useState({
    modelFile: null,
    targetHardware: 'edge',
    optimizations: ['quantization', 'pruning'],
    precision: 'fp16',
  });
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [results, setResults] = useState(null);

  const handleOptimize = async (optimizationData) => {
    setIsOptimizing(true);
    
    // Simulate optimization process
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Mock results
    setResults({
      originalSize: '2.1 GB',
      optimizedSize: '145 MB',
      compressionRatio: '93.1%',
      performanceGain: '2.3x faster',
      formats: ['ONNX', 'TensorRT', 'TFLite'],
      downloadLinks: {
        onnx: '/download/model.onnx',
        tensorrt: '/download/model.trt',
        tflite: '/download/model.tflite',
      },
    });
    
    setIsOptimizing(false);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Edge AI Model Optimizer
          </h1>
          <p className="text-text-secondary">
            Optimize and package AI models for efficient edge device deployment
          </p>
        </div>

        {/* Features Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <Zap className="h-8 w-8 text-accent mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Quantization</h3>
            <p className="text-sm text-text-secondary">Reduce model precision while maintaining accuracy</p>
          </div>
          <div className="card text-center">
            <Cpu className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Pruning</h3>
            <p className="text-sm text-text-secondary">Remove unnecessary weights and connections</p>
          </div>
          <div className="card text-center">
            <Smartphone className="h-8 w-8 text-purple-500 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Format Conversion</h3>
            <p className="text-sm text-text-secondary">Convert to edge-optimized formats</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Optimization Form */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Model Optimization</h2>
            <OptimizationForm
              onOptimize={handleOptimize}
              isOptimizing={isOptimizing}
              optimization={optimization}
              setOptimization={setOptimization}
            />
          </div>

          {/* Results Panel */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Optimization Results</h2>
            <OptimizationResults
              results={results}
              isOptimizing={isOptimizing}
            />
          </div>
        </div>
      </div>
    </div>
  );
}