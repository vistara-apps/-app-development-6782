import React, { useState } from 'react'
import { 
  Activity, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Filter
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from 'recharts'

const MonitoringPanel = () => {
  const [timeRange, setTimeRange] = useState('24h')

  const performanceData = [
    { time: '00:00', success: 95, failed: 5, latency: 234 },
    { time: '04:00', success: 98, failed: 2, latency: 189 },
    { time: '08:00', success: 92, failed: 8, latency: 456 },
    { time: '12:00', success: 96, failed: 4, latency: 312 },
    { time: '16:00', success: 94, failed: 6, latency: 278 },
    { time: '20:00', success: 99, failed: 1, latency: 156 },
  ]

  const workflows = [
    {
      id: 1,
      name: 'Customer Analysis Pipeline',
      status: 'running',
      executions: 1247,
      successRate: 98.5,
      avgLatency: '2.3s',
      lastRun: '2 min ago',
      cost: '$12.45'
    },
    {
      id: 2,
      name: 'Content Generation Bot',
      status: 'running',
      executions: 892,
      successRate: 96.2,
      avgLatency: '4.1s',
      lastRun: '5 min ago',
      cost: '$8.92'
    },
    {
      id: 3,
      name: 'Data Enrichment Service',
      status: 'error',
      executions: 456,
      successRate: 87.3,
      avgLatency: '1.8s',
      lastRun: '15 min ago',
      cost: '$4.56'
    },
    {
      id: 4,
      name: 'Image Processing API',
      status: 'paused',
      executions: 234,
      successRate: 99.1,
      avgLatency: '6.2s',
      lastRun: '1 hour ago',
      cost: '$2.34'
    },
  ]

  const alerts = [
    {
      id: 1,
      type: 'error',
      message: 'High error rate detected in Data Enrichment Service',
      time: '5 min ago',
      severity: 'high'
    },
    {
      id: 2,
      type: 'warning',
      message: 'Latency increased by 25% in Customer Analysis Pipeline',
      time: '12 min ago',
      severity: 'medium'
    },
    {
      id: 3,
      type: 'info',
      message: 'New workflow deployment completed successfully',
      time: '1 hour ago',
      severity: 'low'
    },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running':
        return <CheckCircle className="w-4 h-4 text-accent" />
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />
      case 'paused':
        return <Clock className="w-4 h-4 text-yellow-500" />
      default:
        return <Activity className="w-4 h-4 text-text-secondary" />
    }
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      default:
        return <CheckCircle className="w-4 h-4 text-blue-500" />
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Performance Monitoring</h1>
          <p className="text-text-secondary mt-1">Real-time insights into your AI workflows</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 bg-surface border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <button className="btn-secondary">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </button>
          <button className="btn-primary">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Success Rate</p>
              <p className="text-2xl font-bold text-text-primary">96.8%</p>
              <p className="text-accent text-sm">+2.1% from yesterday</p>
            </div>
            <CheckCircle className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg Latency</p>
              <p className="text-2xl font-bold text-text-primary">2.8s</p>
              <p className="text-red-400 text-sm">+0.3s from yesterday</p>
            </div>
            <Clock className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Executions</p>
              <p className="text-2xl font-bold text-text-primary">2,829</p>
              <p className="text-accent text-sm">+156 from yesterday</p>
            </div>
            <Activity className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Error Rate</p>
              <p className="text-2xl font-bold text-text-primary">3.2%</p>
              <p className="text-red-400 text-sm">+0.8% from yesterday</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Success Rate Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 20%)" />
              <XAxis dataKey="time" stroke="hsl(210, 10%, 65%)" />
              <YAxis stroke="hsl(210, 10%, 65%)" />
              <Area 
                type="monotone" 
                dataKey="success" 
                stroke="hsl(160, 70%, 45%)" 
                fill="hsl(160, 70%, 45%)"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Average Latency</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 20%)" />
              <XAxis dataKey="time" stroke="hsl(210, 10%, 65%)" />
              <YAxis stroke="hsl(210, 10%, 65%)" />
              <Line 
                type="monotone" 
                dataKey="latency" 
                stroke="hsl(210, 70%, 50%)" 
                strokeWidth={2}
                dot={{ fill: 'hsl(210, 70%, 50%)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Workflows and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Workflow Status</h3>
          <div className="space-y-4">
            {workflows.map((workflow) => (
              <div key={workflow.id} className="flex items-center justify-between p-4 border border-border rounded-md">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(workflow.status)}
                  <div>
                    <p className="text-text-primary font-medium">{workflow.name}</p>
                    <p className="text-text-secondary text-sm">{workflow.executions} executions • {workflow.lastRun}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-text-primary font-medium">{workflow.successRate}%</p>
                  <p className="text-text-secondary text-sm">{workflow.avgLatency}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Alerts</h3>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-3 border border-border rounded-md">
                {getAlertIcon(alert.type)}
                <div className="flex-1">
                  <p className="text-text-primary text-sm">{alert.message}</p>
                  <p className="text-text-secondary text-xs mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MonitoringPanel