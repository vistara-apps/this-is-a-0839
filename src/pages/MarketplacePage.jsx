import { useState } from 'react';
import { Search, Filter, Star, Cpu, HardDrive, Zap } from 'lucide-react';
import ComputeNodeCard from '../components/marketplace/ComputeNodeCard';
import ModelCard from '../components/marketplace/ModelCard';

export default function MarketplacePage() {
  const [activeTab, setActiveTab] = useState('nodes');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data
  const computeNodes = [
    {
      nodeId: 'node_001',
      provider: 'AI-PowerLab',
      hardwareSpecs: { gpu: 'RTX 4090', ram: '64GB', cpu: '16-core' },
      pricePerHour: 0.85,
      availabilityStatus: 'online',
      reputationScore: 4.8,
      currentLoad: 45,
    },
    {
      nodeId: 'node_002',
      provider: 'EdgeCompute Inc',
      hardwareSpecs: { gpu: 'A100', ram: '128GB', cpu: '24-core' },
      pricePerHour: 1.25,
      availabilityStatus: 'online',
      reputationScore: 4.9,
      currentLoad: 78,
    },
    {
      nodeId: 'node_003',
      provider: 'CloudBurst AI',
      hardwareSpecs: { gpu: 'V100', ram: '32GB', cpu: '12-core' },
      pricePerHour: 0.65,
      availabilityStatus: 'busy',
      reputationScore: 4.6,
      currentLoad: 95,
    },
  ];

  const models = [
    {
      modelId: 'model_001',
      name: 'GPT-4 Vision',
      description: 'Advanced multimodal language model',
      framework: 'PyTorch',
      optimizedFormats: ['ONNX', 'TensorRT'],
      category: 'language',
    },
    {
      modelId: 'model_002',
      name: 'YOLO v8',
      description: 'Real-time object detection',
      framework: 'PyTorch',
      optimizedFormats: ['ONNX', 'TFLite'],
      category: 'vision',
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Decentralized AI Marketplace
          </h1>
          <p className="text-text-secondary">
            Discover compute providers and AI models from around the world
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('nodes')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'nodes'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                }`}
              >
                Compute Nodes ({computeNodes.length})
              </button>
              <button
                onClick={() => setActiveTab('models')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'models'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                }`}
              >
                AI Models ({models.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
            <input
              type="text"
              placeholder={`Search ${activeTab === 'nodes' ? 'compute nodes' : 'AI models'}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <button className="btn-secondary flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
        </div>

        {/* Content */}
        {activeTab === 'nodes' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {computeNodes
              .filter(node => 
                node.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
                node.hardwareSpecs.gpu.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((node) => (
                <ComputeNodeCard key={node.nodeId} node={node} />
              ))}
          </div>
        )}

        {activeTab === 'models' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {models
              .filter(model => 
                model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                model.description.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((model) => (
                <ModelCard key={model.modelId} model={model} />
              ))}
          </div>
        )}
      </div>
    </div>
  );
}