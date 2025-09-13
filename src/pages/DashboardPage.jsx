import { useState } from 'react';
import { useUser } from '../context/UserContext';
import { BarChart3, TrendingUp, Cpu, Clock, DollarSign, Activity } from 'lucide-react';

export default function DashboardPage() {
  const { user, computeCredits } = useUser();
  const [timeRange, setTimeRange] = useState('7d');

  // Mock data
  const stats = {
    totalInferences: 1247,
    totalSpent: 89.45,
    avgExecutionTime: '2.3s',
    successRate: 98.2,
  };

  const recentInferences = [
    {
      id: 'req_001',
      model: 'GPT-4 Vision',
      status: 'completed',
      cost: 0.05,
      duration: '2.1s',
      timestamp: '2 minutes ago',
    },
    {
      id: 'req_002',
      model: 'YOLO v8',
      status: 'completed',
      cost: 0.03,
      duration: '0.8s',
      timestamp: '15 minutes ago',
    },
    {
      id: 'req_003',
      model: 'Whisper',
      status: 'failed',
      cost: 0.00,
      duration: '-',
      timestamp: '1 hour ago',
    },
  ];

  if (!user) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="card text-center">
            <h2 className="text-xl font-semibold mb-2">Please Connect Your Wallet</h2>
            <p className="text-text-secondary">
              Connect your wallet to access your dashboard and view usage statistics.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Dashboard
          </h1>
          <p className="text-text-secondary">
            Welcome back, {user.username}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Total Inferences</p>
                <p className="text-2xl font-bold text-text-primary">{stats.totalInferences}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Total Spent</p>
                <p className="text-2xl font-bold text-text-primary">${stats.totalSpent}</p>
              </div>
              <DollarSign className="h-8 w-8 text-accent" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Avg Execution</p>
                <p className="text-2xl font-bold text-text-primary">{stats.avgExecutionTime}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Success Rate</p>
                <p className="text-2xl font-bold text-text-primary">{stats.successRate}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Inferences */}
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Recent Inferences</h2>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="text-sm border border-gray-200 rounded px-3 py-1"
              >
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
              </select>
            </div>

            <div className="space-y-3">
              {recentInferences.map((inference) => (
                <div
                  key={inference.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      inference.status === 'completed' ? 'bg-green-500' :
                      inference.status === 'failed' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} />
                    <div>
                      <p className="font-medium text-sm">{inference.model}</p>
                      <p className="text-xs text-text-secondary">{inference.id}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-medium">${inference.cost.toFixed(2)}</p>
                    <p className="text-text-secondary">{inference.duration}</p>
                  </div>
                  <div className="text-xs text-text-secondary">
                    {inference.timestamp}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Account Info */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="font-semibold mb-4">Account Balance</h3>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">
                  {computeCredits}
                </div>
                <p className="text-sm text-text-secondary mb-4">Compute Credits</p>
                <button className="btn-primary w-full text-sm">
                  Add Credits
                </button>
              </div>
            </div>

            <div className="card">
              <h3 className="font-semibold mb-4">API Access</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    API Key
                  </label>
                  <div className="flex">
                    <code className="flex-1 px-3 py-2 bg-gray-50 rounded-l border text-xs">
                      {user.apiKey}
                    </code>
                    <button className="px-3 py-2 bg-gray-200 rounded-r border border-l-0 text-xs hover:bg-gray-300">
                      Copy
                    </button>
                  </div>
                </div>
                <div className="text-xs text-text-secondary">
                  Keep your API key secure and don't share it publicly.
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full btn-secondary text-sm">
                  Run Inference
                </button>
                <button className="w-full btn-secondary text-sm">
                  Optimize Model
                </button>
                <button className="w-full btn-secondary text-sm">
                  Browse Marketplace
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}