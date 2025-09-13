import { Upload, Settings } from 'lucide-react';

export default function OptimizationForm({ onOptimize, isOptimizing, optimization, setOptimization }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onOptimize(optimization);
  };

  const updateOptimization = (field, value) => {
    setOptimization(prev => ({ ...prev, [field]: value }));
  };

  const toggleOptimization = (type) => {
    setOptimization(prev => ({
      ...prev,
      optimizations: prev.optimizations.includes(type)
        ? prev.optimizations.filter(opt => opt !== type)
        : [...prev.optimizations, type]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Model Upload */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Upload Model
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors">
          <Upload className="h-8 w-8 text-text-secondary mx-auto mb-2" />
          <p className="text-text-secondary mb-1">Click to upload or drag and drop</p>
          <p className="text-xs text-text-secondary">Supports .pt, .pb, .onnx, .h5 files</p>
          <input
            type="file"
            accept=".pt,.pb,.onnx,.h5"
            className="hidden"
            onChange={(e) => updateOptimization('modelFile', e.target.files[0])}
          />
        </div>
        {optimization.modelFile && (
          <p className="text-sm text-accent mt-2">
            Selected: {optimization.modelFile.name}
          </p>
        )}
      </div>

      {/* Target Hardware */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Target Hardware
        </label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'edge', label: 'Edge Device', desc: 'Mobile, IoT' },
            { value: 'cpu', label: 'CPU', desc: 'Server CPU' },
            { value: 'gpu', label: 'GPU', desc: 'GPU inference' },
          ].map((option) => (
            <label
              key={option.value}
              className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                optimization.targetHardware === option.value
                  ? 'border-primary bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <input
                type="radio"
                value={option.value}
                checked={optimization.targetHardware === option.value}
                onChange={(e) => updateOptimization('targetHardware', e.target.value)}
                className="sr-only"
              />
              <div className="text-center">
                <div className="font-medium text-sm">{option.label}</div>
                <div className="text-xs text-text-secondary">{option.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Optimization Techniques */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Optimization Techniques
        </label>
        <div className="space-y-2">
          {[
            { key: 'quantization', label: 'Quantization', desc: 'Reduce precision (FP32 → FP16/INT8)' },
            { key: 'pruning', label: 'Pruning', desc: 'Remove unnecessary weights' },
            { key: 'distillation', label: 'Knowledge Distillation', desc: 'Create smaller student model' },
          ].map((technique) => (
            <label
              key={technique.key}
              className="flex items-start p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
            >
              <input
                type="checkbox"
                checked={optimization.optimizations.includes(technique.key)}
                onChange={() => toggleOptimization(technique.key)}
                className="mt-1 mr-3"
              />
              <div>
                <div className="font-medium text-sm">{technique.label}</div>
                <div className="text-xs text-text-secondary">{technique.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Precision */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Target Precision
        </label>
        <select
          value={optimization.precision}
          onChange={(e) => updateOptimization('precision', e.target.value)}
          className="input-field"
        >
          <option value="fp32">FP32 (Full Precision)</option>
          <option value="fp16">FP16 (Half Precision)</option>
          <option value="int8">INT8 (8-bit Integer)</option>
          <option value="int4">INT4 (4-bit Integer)</option>
        </select>
      </div>

      {/* Advanced Settings */}
      <details className="group">
        <summary className="cursor-pointer flex items-center text-sm font-medium text-text-primary">
          <Settings className="h-4 w-4 mr-2" />
          Advanced Settings
        </summary>
        <div className="mt-3 space-y-3 pl-6 border-l-2 border-gray-200">
          <div>
            <label className="block text-sm text-text-secondary mb-1">
              Accuracy Threshold (%)
            </label>
            <input
              type="number"
              placeholder="95"
              min="0"
              max="100"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-1">
              Target Size Reduction (%)
            </label>
            <input
              type="number"
              placeholder="80"
              min="0"
              max="99"
              className="input-field"
            />
          </div>
        </div>
      </details>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isOptimizing || !optimization.modelFile}
        className={`w-full flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
          isOptimizing || !optimization.modelFile
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'btn-primary'
        }`}
      >
        {isOptimizing ? 'Optimizing Model...' : 'Start Optimization'}
      </button>
    </form>
  );
}