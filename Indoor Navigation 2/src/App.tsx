import { useState, useCallback } from 'react';
import { FloorMap } from './components/FloorMap';
import { NavigationPanel } from './components/NavigationPanel';
import { InstructionsPanel } from './components/InstructionsPanel';
import { BlockedAreasPanel } from './components/BlockedAreasPanel';
import { NavigationResponse } from './agents/NavigationController';
import { getNavigationController } from './agents/NavigationController';

export function App() {
  const [navigationResult, setNavigationResult] = useState<NavigationResponse | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | undefined>();
  const [mapStart, setMapStart] = useState<string | null>(null);
  const [mapEnd, setMapEnd] = useState<string | null>(null);
  
  const handleNavigationResult = useCallback((result: NavigationResponse | null) => {
    setNavigationResult(result);
    if (result?.pathResult?.path && result.pathResult.path.length > 0) {
      setSelectedNode(result.pathResult.path[result.pathResult.path.length - 1]);
    }
  }, []);
  
  const handleLocationSelect = useCallback((locationId: string) => {
    setSelectedNode(locationId);
  }, []);
  
  const handleNodeClick = useCallback(async (nodeId: string) => {
    // First click sets start, second click sets end and triggers navigation
    if (!mapStart) {
      setMapStart(nodeId);
      setMapEnd(null);
      setSelectedNode(nodeId);
      setNavigationResult(null);
    } else if (!mapEnd) {
      setMapEnd(nodeId);
      setSelectedNode(nodeId);
      
      // Automatically trigger navigation
      const controller = getNavigationController();
      const result = await controller.navigate(mapStart, nodeId);
      setNavigationResult(result);
    } else {
      // Clear and start over
      setMapStart(nodeId);
      setMapEnd(null);
      setSelectedNode(nodeId);
      setNavigationResult(null);
    }
  }, [mapStart, mapEnd]);
  
  const handleClearMapSelection = useCallback(() => {
    setMapStart(null);
    setMapEnd(null);
    setNavigationResult(null);
  }, []);
  
  const handleBlockChange = useCallback(() => {
    // Reset navigation if route is affected by blocked areas
    if (navigationResult) {
      setNavigationResult(null);
    }
  }, [navigationResult]);
  
  const highlightedPath = navigationResult?.success && navigationResult?.pathResult?.path 
    ? navigationResult.pathResult.path 
    : [];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Header */}
      <header className="relative z-10 bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/25">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-800 animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  MRUH Campus Navigator
                </h1>
                <p className="text-sm text-slate-400">AI-Powered Indoor Navigation</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {(mapStart || mapEnd) && (
                <button
                  onClick={handleClearMapSelection}
                  className="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 hover:text-rose-200 rounded-lg text-sm font-medium transition-all duration-200 border border-rose-500/30 flex items-center gap-1.5"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Clear Selection
                </button>
              )}
              
              <div className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-sm font-medium text-emerald-400">System Active</span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Floor Map - First Section */}
        <div className="animate-slideInDown">
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Interactive Floor Map</h2>
                  <p className="text-xs text-slate-400">Click on rooms to navigate</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {highlightedPath.length > 0 && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                    <span className="text-xs font-medium text-cyan-400">{highlightedPath.length} waypoints</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="p-4">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-700/30">
                <FloorMap 
                  highlightedPath={highlightedPath}
                  selectedNode={selectedNode}
                  onNodeClick={handleNodeClick}
                />
              </div>
            </div>
            
            <div className="px-5 py-3 bg-slate-900/30 border-t border-slate-700/50 flex items-center justify-between text-xs">
              <div className="text-slate-400">
                {mapStart && mapEnd ? `Route: ${mapStart} → ${mapEnd}` : 'Select two points on the map to navigate'}
              </div>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-400">Start</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                  <span className="text-slate-400">End</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-amber-500/50 border border-amber-500"></span>
                  <span className="text-slate-400">Selected</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Setup - Second Section */}
        <div className="animate-slideInLeft">
          <NavigationPanel
            onNavigationResult={handleNavigationResult}
            onLocationSelect={handleLocationSelect}
          />
        </div>

        {/* Route Directions - Third Section */}
        {navigationResult && (
          <div className="animate-slideInUp">
            <InstructionsPanel
              instructions={navigationResult.instructions || null}
            />
          </div>
        )}

        {/* Area Control - Fourth Section */}
        <div className="animate-slideInRight">
          <BlockedAreasPanel onBlockChange={handleBlockChange} />
        </div>
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 mt-8 py-6 bg-slate-900/50 border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400">MRUH Campus Indoor Navigation System</p>
          <p className="mt-1 text-sm text-slate-500">School of Engineering - Ground Floor</p>
        </div>
      </footer>
    </div>
  );
}
