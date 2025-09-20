import React, { useState } from 'react'
import { 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  Download,
  Calendar,
  Users,
  Zap,
  Eye
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const BillingPanel = () => {
  const [billingPeriod, setBillingPeriod] = useState('current')

  const monthlyUsage = [
    { month: 'Jan', amount: 1240, executions: 12400 },
    { month: 'Feb', amount: 1580, executions: 15800 },
    { month: 'Mar', amount: 1320, executions: 13200 },
    { month: 'Apr', amount: 1890, executions: 18900 },
    { month: 'May', amount: 2100, executions: 21000 },
    { month: 'Jun', amount: 1950, executions: 19500 },
  ]

  const usageByWorkflow = [
    { name: 'Customer Analysis', usage: 45, color: '#3b82f6' },
    { name: 'Content Generation', usage: 30, color: '#10b981' },
    { name: 'Data Processing', usage: 15, color: '#f59e0b' },
    { name: 'Image Enhancement', usage: 10, color: '#ef4444' },
  ]

  const invoices = [
    {
      id: 'INV-001',
      date: '2024-01-01',
      amount: '$1,950.00',
      status: 'paid',
      period: 'June 2024'
    },
    {
      id: 'INV-002',
      date: '2024-01-01',
      amount: '$2,100.00',
      status: 'paid',
      period: 'May 2024'
    },
    {
      id: 'INV-003',
      date: '2024-04-01',
      amount: '$1,890.00',
      status: 'paid',
      period: 'April 2024'
    },
    {
      id: 'INV-004',
      date: '2024-03-01',
      amount: '$1,320.00',
      status: 'paid',
      period: 'March 2024'
    },
  ]

  const currentUsage = {
    totalCost: 1240.50,
    executions: 12450,
    bandwidth: 245,
    storage: 12.5,
    planLimit: 25000,
    planName: 'Pro Plan'
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Billing & Usage</h1>
          <p className="text-text-secondary mt-1">Monitor costs and manage your subscription</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select 
            value={billingPeriod}
            onChange={(e) => setBillingPeriod(e.target.value)}
            className="px-3 py-2 bg-surface border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="current">Current Month</option>
            <option value="last">Last Month</option>
            <option value="yearly">This Year</option>
          </select>
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button className="btn-primary">
            <CreditCard className="w-4 h-4 mr-2" />
            Upgrade Plan
          </button>
        </div>
      </div>

      {/* Current Usage Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Current Month</p>
              <p className="text-2xl font-bold text-text-primary">${currentUsage.totalCost.toLocaleString()}</p>
              <p className="text-accent text-sm">+12% from last month</p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Executions</p>
              <p className="text-2xl font-bold text-text-primary">{currentUsage.executions.toLocaleString()}</p>
              <p className="text-primary text-sm">{Math.round((currentUsage.executions / currentUsage.planLimit) * 100)}% of plan limit</p>
            </div>
            <Zap className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Bandwidth</p>
              <p className="text-2xl font-bold text-text-primary">{currentUsage.bandwidth} GB</p>
              <p className="text-text-secondary text-sm">Data transfer</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Storage</p>
              <p className="text-2xl font-bold text-text-primary">{currentUsage.storage} GB</p>
              <p className="text-text-secondary text-sm">Workflow data</p>
            </div>
            <Users className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Usage Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Monthly Spending</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 20%)" />
              <XAxis dataKey="month" stroke="hsl(210, 10%, 65%)" />
              <YAxis stroke="hsl(210, 10%, 65%)" />
              <Bar dataKey="amount" fill="hsl(210, 70%, 50%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Usage by Workflow</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={usageByWorkflow}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="usage"
              >
                {usageByWorkflow.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {usageByWorkflow.map((workflow, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: workflow.color }}
                  ></div>
                  <span className="text-sm text-text-secondary">{workflow.name}</span>
                </div>
                <span className="text-sm text-text-primary">{workflow.usage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Plan Details and Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Current Plan</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Plan</span>
              <span className="text-text-primary font-medium">{currentUsage.planName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Executions</span>
              <span className="text-text-primary">{currentUsage.executions.toLocaleString()} / {currentUsage.planLimit.toLocaleString()}</span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full" 
                style={{ width: `${(currentUsage.executions / currentUsage.planLimit) * 100}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Next billing</span>
              <span className="text-text-primary">July 15, 2024</span>
            </div>
            <button className="w-full btn-primary">Upgrade Plan</button>
          </div>
        </div>

        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Invoice History</h3>
          <div className="space-y-3">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between p-4 border border-border rounded-md">
                <div className="flex items-center space-x-4">
                  <Calendar className="w-5 h-5 text-text-secondary" />
                  <div>
                    <p className="text-text-primary font-medium">{invoice.period}</p>
                    <p className="text-text-secondary text-sm">{invoice.id} • {invoice.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-text-primary font-medium">{invoice.amount}</p>
                    <p className="text-accent text-sm capitalize">{invoice.status}</p>
                  </div>
                  <button className="btn-secondary p-2">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="btn-secondary p-2">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BillingPanel