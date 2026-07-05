import React, { useState } from 'react';

interface TabProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

const Tab: React.FC<TabProps> = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2.5 text-sm font-medium rounded-t-xl transition-all ${
      active 
        ? 'bg-slate-800/80 text-cyan-400 border-t border-l border-r border-cyan-500/30' 
        : 'bg-slate-700/30 text-slate-400 hover:text-white hover:bg-slate-700/50'
    }`}
  >
    {label}
  </button>
);

export const SystemInfoPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('architecture');
  
  return (
    <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
      {/* Tabs */}
      <div className="flex gap-1 px-4 pt-4 bg-slate-900/30 border-b border-slate-700/50">
        <Tab label="Architecture" active={activeTab === 'architecture'} onClick={() => setActiveTab('architecture')} />
        <Tab label="Agents" active={activeTab === 'agents'} onClick={() => setActiveTab('agents')} />
        <Tab label="Pathfinding" active={activeTab === 'pathfinding'} onClick={() => setActiveTab('pathfinding')} />
        <Tab label="API" active={activeTab === 'api'} onClick={() => setActiveTab('api')} />
      </div>
      
      <div className="p-6 max-h-96 overflow-y-auto">
        {activeTab === 'architecture' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Agentic AI Architecture</h3>
            
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
              <h4 className="font-semibold text-cyan-400 mb-3">System Flow</h4>
              <pre className="text-xs text-slate-400 overflow-x-auto font-mono">
{`┌─────────────────────────────────────────────────────────┐
│                  USER INTERFACE                          │
│  (Natural Language Query / Location Selection)           │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│              NAVIGATION CONTROLLER                       │
│         (Orchestrates all agents)                        │
└───────────────────────┬─────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
┌───────────────┐ ┌───────────────┐ ┌───────────────┐
│   NLP Agent   │ │  Pathfinding  │ │  Instruction  │
│   (Parse &    │ │    Agent      │ │    Agent      │
│   Understand) │ │   (A* Route)  │ │  (Humanize)   │
└───────────────┘ └───────────────┘ └───────────────┘
        │               │               │
        └───────────────┼───────────────┘
                        ▼
              ┌───────────────────┐
              │   Policy Agent    │
              │ (Access Control)  │
              └───────────────────┘`}
              </pre>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-300">Key Components</h4>
              <ul className="text-sm text-slate-400 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mt-1.5 flex-shrink-0"></span>
                  <span><strong className="text-white">Navigation Graph</strong>: Spatial representation with 25+ nodes and 30+ edges</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mt-1.5 flex-shrink-0"></span>
                  <span><strong className="text-white">Multi-Agent System</strong>: 4 specialized agents working in coordination</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0"></span>
                  <span><strong className="text-white">A* Pathfinding</strong>: Optimal route calculation with Euclidean heuristic</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-amber-500 rounded-full mt-1.5 flex-shrink-0"></span>
                  <span><strong className="text-white">NLP Processing</strong>: Intent detection and entity extraction</span>
                </li>
              </ul>
            </div>
          </div>
        )}
        
        {activeTab === 'agents' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Agent Responsibilities</h3>
            
            <div className="space-y-3">
              <div className="border border-cyan-500/30 bg-cyan-500/10 p-4 rounded-xl">
                <h4 className="font-semibold text-cyan-400">NLP Agent</h4>
                <p className="text-sm text-slate-300 mt-2">
                  Parses natural language queries, detects navigation intent, extracts source and destination locations, 
                  handles location aliases and variations.
                </p>
                <div className="mt-3 text-xs text-cyan-400/70 font-mono bg-slate-900/50 p-2 rounded-lg">
                  parseQuery() | detectIntent() | extractLocations() | resolveLocation()
                </div>
              </div>
              
              <div className="border border-teal-500/30 bg-teal-500/10 p-4 rounded-xl">
                <h4 className="font-semibold text-teal-400">Pathfinding Agent</h4>
                <p className="text-sm text-slate-300 mt-2">
                  Implements A* algorithm for optimal path computation, manages blocked nodes, 
                  calculates distances and finds alternative routes.
                </p>
                <div className="mt-3 text-xs text-teal-400/70 font-mono bg-slate-900/50 p-2 rounded-lg">
                  findPath() | heuristic() | setBlockedNodes() | findAlternativePaths()
                </div>
              </div>
              
              <div className="border border-emerald-500/30 bg-emerald-500/10 p-4 rounded-xl">
                <h4 className="font-semibold text-emerald-400">Instruction Agent</h4>
                <p className="text-sm text-slate-300 mt-2">
                  Converts computed paths into human-readable step-by-step instructions, 
                  generates voice-friendly narratives with landmarks.
                </p>
                <div className="mt-3 text-xs text-emerald-400/70 font-mono bg-slate-900/50 p-2 rounded-lg">
                  generateInstructions() | createStep() | generateNarrative()
                </div>
              </div>
              
              <div className="border border-amber-500/30 bg-amber-500/10 p-4 rounded-xl">
                <h4 className="font-semibold text-amber-400">Policy Agent</h4>
                <p className="text-sm text-slate-300 mt-2">
                  Manages access control, handles restricted areas, processes temporary blocks, 
                  validates paths and suggests alternatives.
                </p>
                <div className="mt-3 text-xs text-amber-400/70 font-mono bg-slate-900/50 p-2 rounded-lg">
                  checkAccess() | addTemporaryBlock() | validatePath() | findAlternatives()
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'pathfinding' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">A* Pathfinding Algorithm</h3>
            
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
              <h4 className="font-semibold text-cyan-400 mb-2">Algorithm Overview</h4>
              <p className="text-sm text-slate-300">
                A* is chosen over Dijkstra for its efficiency with spatial data. It uses a heuristic 
                function to prioritize nodes likely to lead to the goal faster.
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="border-l-4 border-cyan-500 pl-4 py-2">
                <h5 className="font-medium text-white">Cost Function</h5>
                <code className="text-sm bg-slate-900/50 text-cyan-400 px-3 py-1.5 rounded-lg mt-2 inline-block font-mono">
                  f(n) = g(n) + h(n)
                </code>
                <ul className="text-sm text-slate-400 mt-2 space-y-1">
                  <li>• <span className="text-teal-400">g(n)</span>: Actual distance from start to current node</li>
                  <li>• <span className="text-emerald-400">h(n)</span>: Estimated distance from current to goal</li>
                </ul>
              </div>
              
              <div className="border-l-4 border-teal-500 pl-4 py-2">
                <h5 className="font-medium text-white">Heuristic Function</h5>
                <code className="text-sm bg-slate-900/50 text-teal-400 px-3 py-1.5 rounded-lg mt-2 inline-block font-mono">
                  h(n) = √((x₂-x₁)² + (y₂-y₁)²) × 0.02
                </code>
                <p className="text-sm text-slate-400 mt-2">
                  Euclidean distance provides an admissible heuristic, ensuring optimal paths.
                </p>
              </div>
              
              <div className="border-l-4 border-emerald-500 pl-4 py-2">
                <h5 className="font-medium text-white">Edge Weights</h5>
                <p className="text-sm text-slate-400">
                  Edges are weighted by actual walking distance in meters. Bidirectional edges allow movement in both directions.
                </p>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'api' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">API Reference</h3>
            
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700/50">
              <h4 className="text-emerald-400 text-sm font-mono mb-3">POST /api/navigate</h4>
              <pre className="text-xs text-slate-300 overflow-x-auto font-mono">
{`// Request
{
  "query": "Take me from Entrance to Room 2-014",
  "userRole": "visitor"
}

// Response
{
  "success": true,
  "path": ["entrance", "corridor_s_center", 
           "corridor_sw", "corridor_w4", "room_2014"],
  "totalDistance": 42,
  "estimatedTime": "1 minute",
  "steps": [
    { "stepNumber": 1, "action": "From Entrance...", "distance": 8 },
    { "stepNumber": 2, "action": "Turn left...", "distance": 18 }
  ]
}`}
              </pre>
            </div>
            
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700/50">
              <h4 className="text-cyan-400 text-sm font-mono mb-3">GET /api/locations</h4>
              <pre className="text-xs text-slate-300 overflow-x-auto font-mono">
{`// Response
{
  "locations": [
    { "id": "entrance", "name": "Main Entrance", "type": "entrance" },
    { "id": "room_2014", "name": "Room 2-014", "type": "room" },
    { "id": "library", "name": "MRUH Central Library", "type": "landmark" }
  ]
}`}
              </pre>
            </div>
            
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700/50">
              <h4 className="text-amber-400 text-sm font-mono mb-3">POST /api/block-area</h4>
              <pre className="text-xs text-slate-300 overflow-x-auto font-mono">
{`// Request
{ "nodeId": "corridor_w3", "reason": "Maintenance" }

// Response
{ "success": true, "message": "Area blocked successfully" }`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
