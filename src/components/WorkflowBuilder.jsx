import React, { useState, useCallback } from 'react'
import { 
  Plus, 
  Play, 
  Save, 
  Settings,
  Trash2,
  Copy,
  ArrowRight,
  Brain,
  FileText,
  Image,
  Database
} from 'lucide-react'

const WorkflowBuilder = () => {
  const [nodes, setNodes] = useState([])
  const [selectedNode, setSelectedNode] = useState(null)
  const [workflowName, setWorkflowName] = useState('Untitled Workflow')

  const nodeTypes = [
    { 
      id: 'input', 
      name: 'Text Input', 
      icon: FileText, 
      color: 'bg-blue-500',
      description: 'Accepts text input from users'
    },
    { 
      id: 'ai-model', 
      name: 'AI Model', 
      icon: Brain, 
      color: 'bg-purple-500',
      description: 'Processes data using AI models'
    },
    { 
      id: 'image-process', 
      name: 'Image Processor', 
      icon: Image, 
      color: 'bg-green-500',
      description: 'Analyzes and processes images'
    },
    { 
      id: 'database', 
      name: 'Database', 
      icon: Database, 
      color: 'bg-orange-500',
      description: 'Stores and retrieves data'
    },
  ]

  const addNode = useCallback((nodeType) => {
    const newNode = {
      id: `node-${Date.now()}`,
      type: nodeType.id,
      name: nodeType.name,
      icon: nodeType.icon,
      color: nodeType.color,
      x: Math.random() * 400 + 100,
      y: Math.random() * 300 + 100,
      config: {}
    }
    setNodes(prev => [...prev, newNode])
  }, [])

  const deleteNode = useCallback((nodeId) => {
    setNodes(prev => prev.filter(node => node.id !== nodeId))
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null)
    }
  }, [selectedNode])

  const updateNodePosition = useCallback((nodeId, x, y) => {
    setNodes(prev => prev.map(node => 
      node.id === nodeId ? { ...node, x, y } : node
    ))
  }, [])

  const executeWorkflow = async () => {
    alert('Workflow execution started! Check the monitoring panel for results.')
  }

  const saveWorkflow = () => {
    alert('Workflow saved successfully!')
  }

  return (
    <div className="h-screen flex">
      {/* Node Palette */}
      <div className="w-80 bg-surface border-r border-border p-6 overflow-y-auto">
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-text-primary mb-4">Workflow Builder</h2>
            <input
              type="text"
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex space-x-2">
            <button onClick={executeWorkflow} className="btn-primary flex-1">
              <Play className="w-4 h-4 mr-2" />
              Run
            </button>
            <button onClick={saveWorkflow} className="btn-secondary">
              <Save className="w-4 h-4" />
            </button>
          </div>

          <div>
            <h3 className="text-md font-medium text-text-primary mb-3">Add Nodes</h3>
            <div className="space-y-2">
              {nodeTypes.map((nodeType) => {
                const Icon = nodeType.icon
                return (
                  <button
                    key={nodeType.id}
                    onClick={() => addNode(nodeType)}
                    className="w-full p-3 bg-bg hover:bg-border/50 border border-border rounded-md text-left transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 ${nodeType.color} rounded-md flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-text-primary font-medium">{nodeType.name}</p>
                        <p className="text-text-secondary text-sm">{nodeType.description}</p>
                      </div>
                      <Plus className="w-4 h-4 text-text-secondary group-hover:text-text-primary" />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {selectedNode && (
            <div>
              <h3 className="text-md font-medium text-text-primary mb-3">Node Configuration</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Node Name</label>
                  <input
                    type="text"
                    value={selectedNode.name}
                    onChange={(e) => {
                      const updatedNode = { ...selectedNode, name: e.target.value }
                      setSelectedNode(updatedNode)
                      setNodes(prev => prev.map(node => 
                        node.id === selectedNode.id ? updatedNode : node
                      ))
                    }}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Settings</label>
                  <textarea
                    placeholder="Add configuration options..."
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    rows={4}
                  />
                </div>
                <button 
                  onClick={() => deleteNode(selectedNode.id)}
                  className="w-full btn-secondary text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Node
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative bg-bg overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Draw connections between nodes */}
          {nodes.map((node, index) => {
            if (index === 0) return null
            const prevNode = nodes[index - 1]
            return (
              <line
                key={`connection-${node.id}`}
                x1={prevNode.x + 100}
                y1={prevNode.y + 25}
                x2={node.x}
                y2={node.y + 25}
                stroke="hsl(210, 70%, 50%)"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
            )
          })}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="10"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="hsl(210, 70%, 50%)"
              />
            </marker>
          </defs>
        </svg>

        {nodes.map((node) => {
          const Icon = node.icon
          return (
            <div
              key={node.id}
              className={`absolute card p-4 w-48 cursor-move hover:shadow-lg transition-shadow ${
                selectedNode?.id === node.id ? 'ring-2 ring-primary' : ''
              }`}
              style={{ left: node.x, top: node.y }}
              onClick={() => setSelectedNode(node)}
              onMouseDown={(e) => {
                const startX = e.clientX - node.x
                const startY = e.clientY - node.y

                const handleMouseMove = (e) => {
                  updateNodePosition(node.id, e.clientX - startX, e.clientY - startY)
                }

                const handleMouseUp = () => {
                  document.removeEventListener('mousemove', handleMouseMove)
                  document.removeEventListener('mouseup', handleMouseUp)
                }

                document.addEventListener('mousemove', handleMouseMove)
                document.addEventListener('mouseup', handleMouseUp)
              }}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${node.color} rounded-md flex items-center justify-center`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-text-primary font-medium text-sm">{node.name}</p>
                  <p className="text-text-secondary text-xs">{node.type}</p>
                </div>
                <Settings className="w-4 h-4 text-text-secondary" />
              </div>
            </div>
          )
        })}

        {nodes.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Brain className="w-16 h-16 text-text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-medium text-text-primary mb-2">Build Your First Workflow</h3>
              <p className="text-text-secondary">Start by adding nodes from the left panel</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default WorkflowBuilder