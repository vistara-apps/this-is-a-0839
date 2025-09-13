import { Star, Cpu, HardDrive, Zap, Circle } from 'lucide-react';

export default function ComputeNodeCard({ node }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'text-green-500';
      case 'busy': return 'text-yellow-500';
      case 'offline': return 'text-red-500';
      default: return 'text-gray-400';
    }
  };

  const getLoadColor = (load) => {
    if (load < 50) return 'bg-green-500';
    if (load < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="card hover:shadow-modal transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-text-primary">{node.provider}</h3>
          <div className="flex items-center mt-1">
            <Circle className={`h-3 w-3 ${getStatusColor(node.availabilityStatus)} mr-2`} fill="currentColor" />
            <span className="text-sm text-text-secondary capitalize">{node.availabilityStatus}</span>
          </div>
        </div>
        <div className="flex items-center">
          <Star className="h-4 w-4 text-yellow-400 mr-1" fill="currentColor" />
          <span className="text-sm font-medium">{node.reputationScore}</span>
        </div>
      </div>

      {/* Hardware Specs */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center text-sm">
          <Zap className="h-4 w-4 text-text-secondary mr-2" />
          <span className="font-medium">GPU:</span>
          <span className="ml-1 text-text-secondary">{node.hardwareSpecs.gpu}</span>
        </div>
        <div className="flex items-center text-sm">
          <HardDrive className="h-4 w-4 text-text-secondary mr-2" />
          <span className="font-medium">RAM:</span>
          <span className="ml-1 text-text-secondary">{node.hardwareSpecs.ram}</span>
        </div>
        <div className="flex items-center text-sm">
          <Cpu className="h-4 w-4 text-text-secondary mr-2" />
          <span className="font-medium">CPU:</span>
          <span className="ml-1 text-text-secondary">{node.hardwareSpecs.cpu}</span>
        </div>
      </div>

      {/* Load Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Current Load</span>
          <span>{node.currentLoad}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${getLoadColor(node.currentLoad)}`}
            style={{ width: `${node.currentLoad}%` }}
          ></div>
        </div>
      </div>

      {/* Pricing and Action */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-2xl font-bold text-primary">${node.pricePerHour}</span>
          <span className="text-sm text-text-secondary">/hour</span>
        </div>
        <button 
          className="btn-primary text-sm px-4 py-2"
          disabled={node.availabilityStatus !== 'online'}
        >
          {node.availabilityStatus === 'online' ? 'Select' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
}