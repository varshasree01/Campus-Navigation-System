import React, { useState } from 'react';
import { getNavigationController } from '../agents/NavigationController';

interface BlockedAreasPanelProps {
  onBlockChange: () => void;
}

export const BlockedAreasPanel: React.FC<BlockedAreasPanelProps> = ({ onBlockChange }) => {
  const [selectedArea, setSelectedArea] = useState('');
  const [blockReason, setBlockReason] = useState('');
  const [blockedAreas, setBlockedAreas] = useState<string[]>([]);
  
  const controller = getNavigationController();
  const locations = controller.getAllLocations();
  
  const handleBlockArea = () => {
    if (!selectedArea || !blockReason) return;
    
    controller.blockArea(selectedArea, blockReason);
    setBlockedAreas(controller.getBlockedAreas());
    setSelectedArea('');
    setBlockReason('');
    onBlockChange();
  };
  
  const handleUnblockArea = (nodeId: string) => {
    controller.unblockArea(nodeId);
    setBlockedAreas(controller.getBlockedAreas());
    onBlockChange();
  };
  
  const handleClearAll = () => {
    controller.clearAllBlocks();
    setBlockedAreas([]);
    onBlockChange();
  };
  
  const getLocationName = (nodeId: string): string => {
    const loc = locations.find(l => l.id === nodeId);
    return loc?.name || nodeId;
  };
  
  return (
    <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-700/50 bg-gradient-to-r from-rose-500/10 to-orange-500/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-rose-500/20">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Area Control</h2>
            <p className="text-xs text-slate-400">Block corridors & rooms</p>
          </div>
        </div>
      </div>
      
      <div className="p-5 space-y-4">
        {/* Block Area Form */}
        <div className="space-y-3">
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/50 transition-all"
          >
            <option value="">Select area to block...</option>
            {locations.filter(l => !blockedAreas.includes(l.id)).map((loc) => (
              <option key={loc.id} value={loc.id}>{loc.name}</option>
            ))}
          </select>
          
          <input
            type="text"
            value={blockReason}
            onChange={(e) => setBlockReason(e.target.value)}
            placeholder="Reason (e.g., Maintenance)"
            className="w-full px-4 py-2.5 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/50 transition-all"
          />
          
          <button
            onClick={handleBlockArea}
            disabled={!selectedArea || !blockReason}
            className="w-full py-2.5 bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 disabled:from-slate-600 disabled:to-slate-600 text-white rounded-xl text-sm font-medium shadow-lg shadow-rose-500/20 disabled:shadow-none transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
            Block Area
          </button>
        </div>
        
        {/* Blocked Areas List */}
        {blockedAreas.length > 0 && (
          <div>
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-sm font-medium text-slate-300">Currently Blocked</h4>
              <button
                onClick={handleClearAll}
                className="text-xs text-rose-400 hover:text-rose-300 font-medium transition-colors"
              >
                Clear All
              </button>
            </div>
            <div className="space-y-2">
              {blockedAreas.map((nodeId) => (
                <div 
                  key={nodeId}
                  className="flex items-center justify-between p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl"
                >
                  <span className="text-sm text-rose-300 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                    </svg>
                    {getLocationName(nodeId)}
                  </span>
                  <button
                    onClick={() => handleUnblockArea(nodeId)}
                    className="text-xs text-rose-400 hover:text-white bg-rose-500/20 hover:bg-rose-500 px-2 py-1 rounded-lg font-medium transition-all"
                  >
                    Unblock
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {blockedAreas.length === 0 && (
          <div className="py-4 text-center">
            <div className="w-12 h-12 bg-slate-700/30 rounded-full flex items-center justify-center mx-auto mb-2">
              <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm text-slate-500">All areas accessible</p>
          </div>
        )}
      </div>
    </div>
  );
};
