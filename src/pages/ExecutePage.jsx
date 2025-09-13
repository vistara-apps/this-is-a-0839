import { useState } from 'react';
import { useUser } from '../context/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import InferenceForm from '../components/execute/InferenceForm';
import { AlertCircle, CheckCircle, Loader } from 'lucide-react';

export default function ExecutePage() {
  const { user, isConnected } = useUser();
  const { createSession } = usePaymentContext();
  const [inference, setInference] = useState({
    model: '',
    input: '',
    parameters: {},
    targetHardware: 'auto',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [paid, setPaid] = useState(false);

  const handleSubmit = async (inferenceData) => {
    if (!isConnected) {
      setError('Please connect your wallet to run inference');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setResult(null);

    try {
      // Handle payment for inference
      if (!paid) {
        await createSession('$0.05'); // Cost for inference
        setPaid(true);
      }

      // Simulate inference processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock result
      setResult({
        requestId: `req_${Date.now()}`,
        output: 'This is a simulated inference result. In a real implementation, this would contain the actual model output.',
        executionTime: '2.34s',
        cost: '$0.05',
        nodeUsed: 'node_001',
      });
    } catch (err) {
      setError(err.message || 'Inference failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="card text-center">
            <AlertCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Wallet Connection Required</h2>
            <p className="text-text-secondary mb-4">
              Please connect your wallet to access the AI inference execution platform.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            AI Model Execution
          </h1>
          <p className="text-text-secondary">
            Run AI models on optimal compute resources through our unified API
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Inference Form */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Configure Inference</h2>
            <InferenceForm
              onSubmit={handleSubmit}
              isProcessing={isProcessing}
              inference={inference}
              setInference={setInference}
            />
          </div>

          {/* Results Panel */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Execution Results</h2>
            
            {isProcessing && (
              <div className="flex flex-col items-center justify-center py-8">
                <Loader className="h-8 w-8 text-primary animate-spin mb-4" />
                <p className="text-text-secondary">Processing inference request...</p>
                <p className="text-sm text-text-secondary mt-2">
                  Finding optimal compute node and executing model
                </p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                  <span className="text-red-700 font-medium">Error</span>
                </div>
                <p className="text-red-600 mt-1">{error}</p>
              </div>
            )}

            {result && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-green-700 font-medium">Inference Completed</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Request ID
                    </label>
                    <code className="block w-full px-3 py-2 bg-gray-50 rounded border text-sm">
                      {result.requestId}
                    </code>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Output
                    </label>
                    <div className="w-full px-3 py-2 bg-gray-50 rounded border text-sm">
                      {result.output}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <span className="block text-text-secondary">Execution Time</span>
                      <span className="font-medium">{result.executionTime}</span>
                    </div>
                    <div>
                      <span className="block text-text-secondary">Cost</span>
                      <span className="font-medium text-accent">{result.cost}</span>
                    </div>
                    <div>
                      <span className="block text-text-secondary">Node Used</span>
                      <span className="font-medium">{result.nodeUsed}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!isProcessing && !result && !error && (
              <div className="py-8 text-center text-text-secondary">
                Configure and submit an inference request to see results here
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}