import { useState, useEffect } from 'react';
import { NavigationController, NavigationResponse } from '../agents/NavigationController';
import { getAllLocations } from '../data/navigationGraph';

interface NavigationPanelProps {
  onNavigationResult: (result: NavigationResponse | null) => void;
  onLocationSelect: (locationId: string) => void;
}

export function NavigationPanel({ onNavigationResult, onLocationSelect }: NavigationPanelProps) {
  const [startLocation, setStartLocation] = useState('');
  const [endLocation, setEndLocation] = useState('');
  const [naturalQuery, setNaturalQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [locations, setLocations] = useState<{ id: string; name: string; type: string }[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLocations(getAllLocations());
  }, []);

  const handleNavigate = async () => {
    if (!startLocation || !endLocation) {
      setError('Please select both start and end locations');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const controller = NavigationController.getInstance();
      const result = await controller.navigate(startLocation, endLocation);
      onNavigationResult(result);
      
      if (!result.success) {
        setError(result.message || result.errorMessage || 'Navigation failed');
      }
    } catch (err) {
      setError('Navigation failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNaturalLanguageQuery = async () => {
    if (!naturalQuery.trim()) {
      setError('Please enter a navigation query');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const controller = NavigationController.getInstance();
      const result = await controller.processNaturalLanguageQuery(naturalQuery);
      onNavigationResult(result);
      
      if (!result.success) {
        setError(result.message || result.errorMessage || 'Query processing failed');
      }
    } catch (err) {
      setError('Failed to process query. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartChange = (value: string) => {
    setStartLocation(value);
    setError(null);
    if (value) {
      onLocationSelect(value);
    }
  };

  const handleEndChange = (value: string) => {
    setEndLocation(value);
    setError(null);
    if (value) {
      onLocationSelect(value);
    }
  };

  const quickDestinations = [
    { id: 'library', label: 'Library' },
    { id: 'auditorium', label: 'Auditorium' },
    { id: 'ladies_washroom', label: 'Washroom' },
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-700/50 bg-gradient-to-r from-cyan-500/10 to-teal-500/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Navigation</h2>
            <p className="text-xs text-slate-400">Find your way around</p>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Dropdown Selection */}
        <div className="space-y-4">
          {/* Start Location */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                Start Location
              </span>
            </label>
            <select
              value={startLocation}
              onChange={(e) => handleStartChange(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
            >
              <option value="">Select start point...</option>
              {locations.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          {/* End Location */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
                Destination
              </span>
            </label>
            <select
              value={endLocation}
              onChange={(e) => handleEndChange(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
            >
              <option value="">Select destination...</option>
              {locations.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          {/* Navigate Button */}
          <button
            onClick={handleNavigate}
            disabled={isLoading || !startLocation || !endLocation}
            className="w-full py-3 px-4 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 disabled:from-slate-600 disabled:to-slate-600 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 disabled:shadow-none transition-all duration-300 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Finding Route...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <span>Get Directions</span>
              </>
            )}
          </button>
        </div>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-600/50"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-3 bg-slate-800/80 text-slate-400">or use natural language</span>
          </div>
        </div>

        {/* Natural Language Input */}
        <div className="space-y-3">
          <div className="relative">
            <input
              type="text"
              value={naturalQuery}
              onChange={(e) => {
                setNaturalQuery(e.target.value);
                setError(null);
              }}
              onKeyPress={(e) => e.key === 'Enter' && handleNaturalLanguageQuery()}
              placeholder="e.g., Take me from Entrance to Room 2-014"
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all pr-12"
            />
            <button
              onClick={handleNaturalLanguageQuery}
              disabled={isLoading || !naturalQuery.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-teal-500 hover:bg-teal-600 disabled:bg-slate-600 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* Quick Destinations */}
        <div>
          <p className="text-xs text-slate-400 mb-2">Quick destinations from Entrance:</p>
          <div className="flex flex-wrap gap-2">
            {quickDestinations.map((dest) => (
              <button
                key={dest.id}
                onClick={() => {
                  setStartLocation('entrance');
                  setEndLocation(dest.id);
                  handleStartChange('entrance');
                }}
                className="px-3 py-1.5 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/50 hover:border-cyan-500/30 rounded-lg text-xs text-slate-300 hover:text-white transition-all"
              >
                {dest.label}
              </button>
            ))}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl">
            <p className="text-sm text-rose-400 flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </p>
          </div>
        )}

        {/* Tips */}
        <div className="p-3 bg-slate-700/30 rounded-xl border border-slate-600/30">
          <p className="text-xs text-slate-400">
            <span className="text-cyan-400 font-medium">Tip:</span> Try natural queries like "How do I get to the library?" or "Navigate from Room 2-011 to Auditorium"
          </p>
        </div>
      </div>
    </div>
  );
}
