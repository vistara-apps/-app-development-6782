import React from 'react'
import { 
  TrendingUp, 
  DollarSign, 
  Activity, 
  Users,
  Play,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Workflows',
      value: '24',
      change: '+12%',
      icon: Activity,
      trend: 'up'
    },
    {
      title: 'Monthly Revenue',
      value: '$15,999.50',
      change: '+8.2%',
      icon: DollarSign,
      trend: 'up'
    },
    {
      title: 'Executions Today',
      value: '1,429',
      change: '+5.4%',
      icon: Play,
      trend: 'up'
    },
    {
      title: 'Active Users',
      value: '89',
      change: '+2.1%',
      icon: Users,
      trend: 'up'
    },
  ]

  const executionData = [
    { name: 'Mon', executions: 420, revenue: 84 },
    { name: 'Tue', executions: 380, revenue: 76 },
    { name: 'Wed', executions: 520, revenue: 104 },
    { name: 'Thu', executions: 610, revenue: 122 },
    { name: 'Fri', executions: 490, revenue: 98 },
    { name: 'Sat', executions: 320, revenue: 64 },
    { name: 'Sun', executions: 280, revenue: 56 },
  ]

  const workflowPerformance = [
    { name: 'Text Analysis', success: 98.5, executions: 450 },
    { name: 'Image Processing', success: 96.2, executions: 320 },
    { name: 'Data Enrichment', success: 99.1, executions: 280 },
    { name: 'Content Generation', success: 94.8, executions: 190 },
  ]

  const recentExecutions = [
    { id: 1, workflow: 'Customer Analysis', status: 'success', duration: '2.3s', cost: '$0.05' },
    { id: 2, workflow: 'Content Generator', status: 'success', duration: '4.1s', cost: '$0.12' },
    { id: 3, workflow: 'Data Processor', status: 'failed', duration: '1.8s', cost: '$0.03' },
    { id: 4, workflow: 'Image Enhancer', status: 'success', duration: '6.2s', cost: '$0.18' },
    { id: 5, workflow: 'Text Summarizer', status: 'success', duration: '3.4s', cost: '$0.08' },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">Monitor your AI workflows performance</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="btn-secondary">
            <Clock className="w-4 h-4 mr-2" />
            Last 7 days
          </button>
          <button className="btn-primary">View Reports</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                  <p className="text-accent text-sm mt-1">{stat.change} from last month</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Execution Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={executionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 20%)" />
              <XAxis dataKey="name" stroke="hsl(210, 10%, 65%)" />
              <YAxis stroke="hsl(210, 10%, 65%)" />
              <Line 
                type="monotone" 
                dataKey="executions" 
                stroke="hsl(210, 70%, 50%)" 
                strokeWidth={2}
                dot={{ fill: 'hsl(210, 70%, 50%)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Revenue by Day</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={executionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 20%)" />
              <XAxis dataKey="name" stroke="hsl(210, 10%, 65%)" />
              <YAxis stroke="hsl(210, 10%, 65%)" />
              <Bar dataKey="revenue" fill="hsl(160, 70%, 45%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Executions</h3>
          <div className="space-y-3">
            {recentExecutions.map((execution) => (
              <div key={execution.id} className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
                <div className="flex items-center space-x-3">
                  {execution.status === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-accent" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                  <div>
                    <p className="text-text-primary font-medium">{execution.workflow}</p>
                    <p className="text-text-secondary text-sm">{execution.duration}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-text-primary font-medium">{execution.cost}</p>
                  <p className={`text-sm ${
                    execution.status === 'success' ? 'text-accent' : 'text-red-500'
                  }`}>
                    {execution.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Top Workflows</h3>
          <div className="space-y-4">
            {workflowPerformance.map((workflow, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-text-primary text-sm">{workflow.name}</span>
                  <span className="text-text-secondary text-sm">{workflow.success}%</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div 
                    className="bg-accent h-2 rounded-full" 
                    style={{ width: `${workflow.success}%` }}
                  ></div>
                </div>
                <p className="text-text-secondary text-xs">{workflow.executions} executions</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard