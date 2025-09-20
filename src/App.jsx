import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import WorkflowBuilder from './components/WorkflowBuilder'
import MonitoringPanel from './components/MonitoringPanel'
import BillingPanel from './components/BillingPanel'
import APIGateway from './components/APIGateway'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'workflows':
        return <WorkflowBuilder />
      case 'monitoring':
        return <MonitoringPanel />
      case 'billing':
        return <BillingPanel />
      case 'api':
        return <APIGateway />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-auto">
        {renderView()}
      </main>
    </div>
  )
}

export default App