import { useState } from 'react';
import { Play, Upload } from 'lucide-react';

export default function InferenceForm({ onSubmit, isProcessing, inference, setInference }) {
  const [inputType, setInputType] = useState('text');

  const models = [
    { id: 'gpt-4-vision', name: 'GPT-4 Vision', type: 'language' },
    { id: 'yolo-v8', name: 'YOLO v8', type: 'vision' },
    { id: 'whisper', name: 'Whisper', type: 'audio' },
    { id: 'stable-diffusion', name: 'Stable Diffusion', type: 'generation' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(inference);
  };

  const updateInference = (field, value) => {
    setInference(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Model Selection */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          AI Model
        </label>
        <select
          value={inference.model}
          onChange={(e) => updateInference('model', e.target.value)}
          className="input-field"
          required
        >
          <option value="">Select a model...</option>
          {models.map((model) => (
            <option key={model.id} value={model.id}>
              {model.name} ({model.type})
            </option>
          ))}
        </select>
      </div>

      {/* Input Type */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Input Type
        </label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="text"
              checked={inputType === 'text'}
              onChange={(e) => setInputType(e.target.value)}
              className="mr-2"
            />
            Text
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="file"
              checked={inputType === 'file'}
              onChange={(e) => setInputType(e.target.value)}
              className="mr-2"
            />
            File Upload
          </label>
        </div>
      </div>

      {/* Input Data */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Input Data
        </label>
        {inputType === 'text' ? (
          <textarea
            value={inference.input}
            onChange={(e) => updateInference('input', e.target.value)}
            placeholder="Enter your input text, prompt, or data..."
            rows={4}
            className="input-field"
            required
          />
        ) : (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 text-text-secondary mx-auto mb-2" />
            <p className="text-text-secondary">Click to upload file or drag and drop</p>
            <input type="file" className="hidden" />
          </div>
        )}
      </div>

      {/* Target Hardware */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Target Hardware
        </label>
        <select
          value={inference.targetHardware}
          onChange={(e) => updateInference('targetHardware', e.target.value)}
          className="input-field"
        >
          <option value="auto">Auto-select optimal</option>
          <option value="gpu">GPU Preferred</option>
          <option value="cpu">CPU Only</option>
          <option value="edge">Edge Device</option>
        </select>
      </div>

      {/* Advanced Parameters */}
      <div>
        <details className="group">
          <summary className="cursor-pointer text-sm font-medium text-text-primary mb-2">
            Advanced Parameters
          </summary>
          <div className="mt-3 space-y-3 pl-4 border-l-2 border-gray-200">
            <div>
              <label className="block text-sm text-text-secondary mb-1">
                Max Tokens
              </label>
              <input
                type="number"
                placeholder="1000"
                className="input-field"
                min="1"
                max="4000"
              />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">
                Temperature
              </label>
              <input
                type="number"
                placeholder="0.7"
                step="0.1"
                min="0"
                max="2"
                className="input-field"
              />
            </div>
          </div>
        </details>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isProcessing || !inference.model || !inference.input}
        className={`w-full flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
          isProcessing || !inference.model || !inference.input
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'btn-primary'
        }`}
      >
        {isProcessing ? (
          'Processing...'
        ) : (
          <>
            <Play className="h-5 w-5 mr-2" />
            Execute Inference
          </>
        )}
      </button>

      {/* Cost Estimate */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-blue-700">Estimated Cost:</span>
          <span className="font-semibold text-blue-900">$0.05</span>
        </div>
        <p className="text-xs text-blue-600 mt-1">
          Final cost depends on execution time and selected compute node
        </p>
      </div>
    </form>
  );
}