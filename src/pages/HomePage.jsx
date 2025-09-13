import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Zap, Shield, Network } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {
  const features = [
    {
      icon: Cpu,
      title: 'Universal Model Execution',
      description: 'Run any AI model on any hardware through a single API.',
    },
    {
      icon: Network,
      title: 'Intelligent Orchestration',
      description: 'Automatically route workloads to optimal compute resources.',
    },
    {
      icon: Zap,
      title: 'Edge Optimization',
      description: 'Optimize models for efficient edge device deployment.',
    },
    {
      icon: Shield,
      title: 'Decentralized Marketplace',
      description: 'Connect with global compute providers securely.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-accent/5 to-purple-50 py-20 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-text-primary mb-6">
                Your Universal AI Execution Layer,{' '}
                <span className="text-primary">Optimized for the Edge</span>
              </h1>
              <p className="text-lg lg:text-xl text-text-secondary mb-8 leading-relaxed">
                DecentraCompute allows developers and businesses to run AI models efficiently 
                across any hardware, from cloud GPUs to edge devices, through a single API 
                and a decentralized marketplace.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/execute" className="btn-primary inline-flex items-center">
                  Start Building
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/marketplace" className="btn-secondary">
                  Explore Marketplace
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-surface rounded-xl shadow-modal p-8 border border-gray-100">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                    <span className="font-medium">GPU Nodes Available</span>
                    <span className="text-2xl font-bold text-accent">1,247</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-accent/5 rounded-lg">
                    <span className="font-medium">Active Inference Jobs</span>
                    <span className="text-2xl font-bold text-primary">8,932</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                    <span className="font-medium">Cost Savings</span>
                    <span className="text-2xl font-bold text-purple-600">67%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Powerful Features for Modern AI
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Built for developers who need reliable, cost-effective AI inference 
              without the complexity of managing infrastructure.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card text-center group hover:shadow-modal transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-secondary">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Scale Your AI Infrastructure?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of developers using DecentraCompute to deploy AI models 
            efficiently across the globe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/execute" 
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200"
            >
              Start Free Trial
            </Link>
            <Link 
              to="/marketplace" 
              className="border border-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors duration-200"
            >
              Browse Providers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}