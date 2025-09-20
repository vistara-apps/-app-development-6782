import React, { useState } from 'react'
import { 
  Key, 
  Plus, 
  Copy, 
  Eye, 
  EyeOff, 
  Settings,
  Trash2,
  Globe,
  Lock,
  Activity,
  Clock
} from 'lucide-react'

const APIGateway = () => {
  const [showApiKey, setShowApiKey] = useState({})

  const apiKeys = [
    {
      id: 1,
      name: 'Production API Key',
      key: 'ff_live_sk_1234567890abcdef',
      status: 'active',
      lastUsed: '2 hours ago',
      requests: 15420,
      permissions: ['read', 'write', 'execute']
    },
    {
      id: 2,
      name: 'Development Key',
      key: 'ff_dev_sk_abcdef1234567890',
      status: 'active',
      lastUsed: '5 minutes ago',
      requests: 892,
      permissions: ['read', 'execute']
    },
    {
      id: 3,
      name: 'Client Demo Key',
      key: 'ff_demo_sk_fedcba0987654321',
      status: 'restricted',
      lastUsed: '1 day ago',
      requests: 234,
      permissions: ['read']
    },
  ]

  const exposedWorkflows = [
    {
      id: 1,
      name: 'Customer Sentiment Analysis',
      endpoint: '/api/v1/workflows/sentiment-analysis',
      method: 'POST',
      status: 'active',
      requests: 2340,
      lastCall: '1 min ago',
      rateLimit: '1000/hour'
    },
    {
      id: 2,
      name: 'Content Generation API',
      endpoint: '/api/v1/workflows/content-generator',
      method: 'POST',
      status: 'active',
      requests: 1820,
      lastCall: '3 min ago',
      rateLimit: '500/hour'
    },
    {
      id: 3,
      name: 'Data Enrichment Service',
      endpoint: '/api/v1/workflows/data-enrichment',
      method: 'POST',
      status: 'maintenance',
      requests: 0,
      lastCall: 'Never',
      rateLimit: '2000/hour'
    },
  ]

  const recentActivity = [
    {
      id: 1,
      action: 'API Call',
      endpoint: '/api/v1/workflows/sentiment-analysis',
      status: 'success',
      responseTime: '234ms',
      timestamp: '2 min ago',
      client: 'Mobile App'
    },
    {
      id: 2,
      action: 'API Call',
      endpoint: '/api/v1/workflows/content-generator',
      status: 'success',
      responseTime: '1.2s',
      timestamp: '5 min ago',
      client: 'Web Dashboard'
    },
    {
      id: 3,
      action: 'Rate Limit Hit',
      endpoint: '/api/v1/workflows/sentiment-analysis',
      status: 'blocked',
      responseTime: '-',
      timestamp: '8 min ago',
      client: 'Unknown'
    },
    {
      id: 4,
      action: 'Authentication Failed',
      endpoint: '/api/v1/workflows/content-generator',
      status: 'error',
      responseTime: '45ms',
      timestamp: '12 min ago',
      client: 'CLI Tool'
    },
  ]

  const toggleApiKeyVisibility = (keyId) => {
    setShowApiKey(prev => ({
      ...prev,
      [keyId]: !prev[keyId]
    }))
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-accent'
      case 'restricted':
        return 'text-yellow-500'
      case 'maintenance':
        return 'text-orange-500'
      case 'success':
        return 'text-accent'
      case 'error':
        return 'text-red-500'
      case 'blocked':
        return 'text-yellow-500'
      default:
        return 'text-text-secondary'
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">API Gateway</h1>
          <p className="text-text-secondary mt-1">Manage API access and monitor usage</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="btn-secondary">
            <Settings className="w-4 h-4 mr-2" />
            Configure
          </button>
          <button className="btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            New API Key
          </button>
        </div>
      </div>

      {/* API Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Endpoints</p>
              <p className="text-2xl font-bold text-text-primary">3</p>
              <p className="text-accent text-sm">2 active</p>
            </div>
            <Globe className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">API Calls Today</p>
              <p className="text-2xl font-bold text-text-primary">4,162</p>
              <p className="text-accent text-sm">+18% from yesterday</p>
            </div>
            <Activity className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Success Rate</p>
              <p className="text-2xl font-bold text-text-primary">99.2%</p>
              <p className="text-accent text-sm">+0.3% from yesterday</p>
            </div>
            <Lock className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg Response</p>
              <p className="text-2xl font-bold text-text-primary">245ms</p>
              <p className="text-yellow-500 text-sm">+12ms from yesterday</p>
            </div>
            <Clock className="w-8 h-8 text-primary" />
          </div>
        </div>
      </div>

      {/* API Keys Management */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary">API Keys</h3>
          <button className="btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            Generate Key
          </button>
        </div>
        <div className="space-y-4">
          {apiKeys.map((apiKey) => (
            <div key={apiKey.id} className="flex items-center justify-between p-4 border border-border rounded-md">
              <div className="flex items-center space-x-4">
                <Key className="w-5 h-5 text-text-secondary" />
                <div>
                  <p className="text-text-primary font-medium">{apiKey.name}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <code className="text-text-secondary text-sm bg-bg px-2 py-1 rounded">
                      {showApiKey[apiKey.id] ? apiKey.key : `${apiKey.key.substring(0, 20)}...`}
                    </code>
                    <button 
                      onClick={() => toggleApiKeyVisibility(apiKey.id)}
                      className="text-text-secondary hover:text-text-primary"
                    >
                      {showApiKey[apiKey.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button 
                      onClick={() => copyToClipboard(apiKey.key)}
                      className="text-text-secondary hover:text-text-primary"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className={`font-medium ${getStatusColor(apiKey.status)}`}>{apiKey.status}</p>
                  <p className="text-text-secondary text-sm">{apiKey.requests} requests</p>
                </div>
                <button className="btn-secondary p-2">
                  <Settings className="w-4 h-4" />
                </button>
                <button className="btn-secondary p-2 text-red-400 hover:text-red-300">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Exposed Workflows */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Exposed Workflows</h3>
          <div className="space-y-4">
            {exposedWorkflows.map((workflow) => (
              <div key={workflow.id} className="p-4 border border-border rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-text-primary font-medium">{workflow.name}</h4>
                  <span className={`text-sm ${getStatusColor(workflow.status)}`}>{workflow.status}</span>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="text-text-secondary">
                    <span className="font-medium text-primary">{workflow.method}</span> {workflow.endpoint}
                  </p>
                  <p className="text-text-secondary">{workflow.requests} requests • {workflow.lastCall}</p>
                  <p className="text-text-secondary">Rate limit: {workflow.rateLimit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 border border-border rounded-md">
                <div className="flex items-center space-x-3">
                  <Activity className="w-4 h-4 text-text-secondary" />
                  <div>
                    <p className="text-text-primary text-sm">{activity.action}</p>
                    <p className="text-text-secondary text-xs">{activity.endpoint}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm ${getStatusColor(activity.status)}`}>{activity.status}</p>
                  <p className="text-text-secondary text-xs">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default APIGateway