import { Download, CheckCircle, Loader, FileText, Zap } from 'lucide-react';

export default function OptimizationResults({ results, isOptimizing }) {
  if (isOptimizing) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <Loader className="h-8 w-8 text-primary animate-spin mb-4" />
        <p className="text-text-secondary">Optimizing your model...</p>
        <p className="text-sm text-text-secondary mt-2">
          This may take several minutes depending on model size
        </p>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="py-8 text-center text-text-secondary">
        Upload and optimize a model to see results here
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Success Message */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          <span className="text-green-700 font-medium">Optimization Completed</span>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <FileText className="h-5 w-5 text-blue-500 mr-2" />
            <span className="font-medium text-blue-900">Size Reduction</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">{results.compressionRatio}</div>
          <div className="text-sm text-blue-700">
            {results.originalSize} → {results.optimizedSize}
          </div>
        </div>

        <div className="bg-accent/10 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Zap className="h-5 w-5 text-accent mr-2" />
            <span className="font-medium text-green-900">Performance</span>
          </div>
          <div className="text-2xl font-bold text-accent">{results.performanceGain}</div>
          <div className="text-sm text-green-700">inference speed</div>
        </div>
      </div>

      {/* Available Formats */}
      <div>
        <h3 className="font-medium text-text-primary mb-3">Optimized Formats</h3>
        <div className="space-y-2">
          {results.formats.map((format) => (
            <div
              key={format}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div>
                <span className="font-medium">{format}</span>
                <span className="text-sm text-text-secondary ml-2">
                  {format === 'ONNX' && '(Cross-platform)'}
                  {format === 'TensorRT' && '(NVIDIA GPU)'}
                  {format === 'TFLite' && '(Mobile/Edge)'}
                </span>
              </div>
              <button className="btn-secondary text-sm px-3 py-1 flex items-center">
                <Download className="h-4 w-4 mr-1" />
                Download
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Deployment Guide */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h4 className="font-medium text-yellow-900 mb-2">Deployment Notes</h4>
        <ul className="text-sm text-yellow-800 space-y-1">
          <li>• TFLite format recommended for mobile and edge devices</li>
          <li>• ONNX format provides best compatibility across frameworks</li>
          <li>• Test optimized model performance on target hardware</li>
        </ul>
      </div>
    </div>
  );
}