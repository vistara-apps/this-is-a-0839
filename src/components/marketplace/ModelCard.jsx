import { Brain, Code, Cpu } from 'lucide-react';

export default function ModelCard({ model }) {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'language': return Brain;
      case 'vision': return Eye;
      case 'audio': return Mic;
      default: return Cpu;
    }
  };

  const CategoryIcon = getCategoryIcon(model.category);

  return (
    <div className="card hover:shadow-modal transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
            <CategoryIcon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{model.name}</h3>
            <span className="text-sm text-text-secondary capitalize">{model.category}</span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm mb-4">{model.description}</p>

      {/* Framework */}
      <div className="flex items-center mb-4">
        <Code className="h-4 w-4 text-text-secondary mr-2" />
        <span className="text-sm font-medium">Framework:</span>
        <span className="ml-1 text-sm text-text-secondary">{model.framework}</span>
      </div>

      {/* Optimized Formats */}
      <div className="mb-4">
        <span className="text-sm font-medium mb-2 block">Optimized Formats:</span>
        <div className="flex flex-wrap gap-2">
          {model.optimizedFormats.map((format) => (
            <span
              key={format}
              className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md"
            >
              {format}
            </span>
          ))}
        </div>
      </div>

      {/* Action */}
      <button className="btn-primary w-full text-sm">
        Use Model
      </button>
    </div>
  );
}