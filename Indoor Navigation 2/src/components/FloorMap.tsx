import { navigationNodes, NavigationNode } from '../data/navigationGraph';

interface FloorMapProps {
  highlightedPath: string[];
  selectedNode?: string;
  onNodeClick?: (nodeId: string) => void;
}

// Room component for consistent styling
const Room = ({ 
  x, y, width, height, label, subLabel,
  isStart, isEnd, isSelected, isOnPath, onClick 
}: { 
  x: number; y: number; width: number; height: number;
  label: string; subLabel?: string;
  isStart?: boolean; isEnd?: boolean; isSelected?: boolean; isOnPath?: boolean;
  onClick?: () => void;
}) => {
  let fillColor = '#1e293b'; // slate-800
  let strokeColor = '#475569'; // slate-600
  let textColor = '#e2e8f0'; // slate-200
  let strokeWidth = 1.5;
  
  if (isOnPath) {
    fillColor = '#164e63'; // cyan-900
    strokeColor = '#22d3ee'; // cyan-400
    strokeWidth = 2;
  }
  if (isSelected) {
    fillColor = '#422006'; // amber-950
    strokeColor = '#f59e0b'; // amber-500
    strokeWidth = 2.5;
  }
  if (isStart) {
    fillColor = '#052e16'; // green-950
    strokeColor = '#22c55e'; // green-500
    textColor = '#86efac'; // green-300
    strokeWidth = 2.5;
  }
  if (isEnd) {
    fillColor = '#450a0a'; // red-950
    strokeColor = '#ef4444'; // red-500
    textColor = '#fca5a5'; // red-300
    strokeWidth = 2.5;
  }

  return (
    <g 
      onClick={onClick} 
      style={{ cursor: 'pointer' }}
      className="transition-all duration-200"
    >
      <rect
        x={x} y={y} width={width} height={height}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        rx={4}
        className="transition-all duration-200 hover:brightness-125"
      />
      {(isStart || isEnd) && (
        <rect
          x={x} y={y} width={width} height={height}
          fill="none"
          stroke={strokeColor}
          strokeWidth={1}
          rx={4}
          opacity={0.5}
          className="animate-pulse"
        />
      )}
      <text
        x={x + width / 2}
        y={subLabel ? y + height / 2 - 4 : y + height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={textColor}
        fontSize={subLabel ? 7 : 8}
        fontWeight="600"
        className="pointer-events-none select-none"
      >
        {label}
      </text>
      {subLabel && (
        <text
          x={x + width / 2}
          y={y + height / 2 + 8}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#94a3b8"
          fontSize={6}
          className="pointer-events-none select-none"
        >
          {subLabel}
        </text>
      )}
    </g>
  );
};

export function FloorMap({ highlightedPath, selectedNode, onNodeClick }: FloorMapProps) {
  const nodes = navigationNodes;
  
  const startNode = highlightedPath.length > 0 ? highlightedPath[0] : null;
  const endNode = highlightedPath.length > 1 ? highlightedPath[highlightedPath.length - 1] : null;
  
  const getPathD = () => {
    if (highlightedPath.length < 2) return '';
    
    const points = highlightedPath.map(nodeId => {
      const node = nodes.find((n: NavigationNode) => n.id === nodeId);
      if (!node) return null;
      const x = 50 + (node.x / 800) * 700;
      const y = 30 + (node.y / 600) * 540;
      return { x, y };
    }).filter(Boolean) as { x: number; y: number }[];
    
    if (points.length < 2) return '';
    
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    return d;
  };

  const isOnPath = (nodeId: string) => highlightedPath.includes(nodeId);
  
  // Layout constants matching the blueprint exactly
  const mapPadding = 50;
  const mapWidth = 700;
  const mapHeight = 540;
  
  // Room dimensions
  const sideRoomWidth = 70;
  const sideRoomHeight = 55;
  const topRoomWidth = 85;
  const topRoomHeight = 50;
  const bottomRoomWidth = 120;
  const bottomRoomHeight = 60;
  
  // Corridor width
  const corridorWidth = 45;
  
  // Calculate positions
  const leftRoomX = mapPadding;
  const rightRoomX = mapPadding + mapWidth - sideRoomWidth;
  const topRoomY = mapPadding;
  const bottomAreaY = mapPadding + mapHeight - bottomRoomHeight;
  
  // Library dimensions
  const libraryX = leftRoomX + sideRoomWidth + corridorWidth + 10;
  const libraryY = topRoomY + topRoomHeight + corridorWidth + 10;
  const libraryWidth = mapWidth - 2 * (sideRoomWidth + corridorWidth + 10);
  const libraryHeight = mapHeight - topRoomHeight - bottomRoomHeight - 2 * corridorWidth - 20;

  return (
    <svg viewBox="0 0 800 620" className="w-full h-full bg-slate-900">
      <defs>
        {/* Gradients */}
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        
        <linearGradient id="libraryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#134e4a" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        
        <linearGradient id="corridorGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
        
        <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        <filter id="strongGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        <pattern id="gridPattern" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#334155" strokeWidth="0.5" opacity="0.3"/>
        </pattern>
      </defs>
      
      {/* Background */}
      <rect width="100%" height="100%" fill="url(#bgGradient)" />
      <rect width="100%" height="100%" fill="url(#gridPattern)" />
      
      {/* Building Outline */}
      <rect 
        x={mapPadding - 5} 
        y={mapPadding - 5} 
        width={mapWidth + 10} 
        height={mapHeight + 10} 
        fill="none" 
        stroke="#0ea5e9" 
        strokeWidth="3"
        rx={8}
        opacity={0.6}
      />
      
      {/* Corridor Areas */}
      {/* West Corridor */}
      <rect
        x={leftRoomX + sideRoomWidth}
        y={topRoomY + topRoomHeight}
        width={corridorWidth}
        height={mapHeight - topRoomHeight - bottomRoomHeight}
        fill="url(#corridorGradient)"
        opacity={0.4}
        rx={4}
      />
      {/* East Corridor */}
      <rect
        x={rightRoomX - corridorWidth}
        y={topRoomY + topRoomHeight}
        width={corridorWidth}
        height={mapHeight - topRoomHeight - bottomRoomHeight}
        fill="url(#corridorGradient)"
        opacity={0.4}
        rx={4}
      />
      {/* North Corridor */}
      <rect
        x={leftRoomX + sideRoomWidth}
        y={topRoomY + topRoomHeight}
        width={mapWidth - 2 * sideRoomWidth}
        height={corridorWidth}
        fill="url(#corridorGradient)"
        opacity={0.4}
        rx={4}
      />
      {/* South Corridor */}
      <rect
        x={leftRoomX + sideRoomWidth}
        y={bottomAreaY - corridorWidth}
        width={mapWidth - 2 * sideRoomWidth}
        height={corridorWidth}
        fill="url(#corridorGradient)"
        opacity={0.4}
        rx={4}
      />
      
      {/* Corridor Labels */}
      <text x={leftRoomX + sideRoomWidth + corridorWidth/2} y={mapPadding + mapHeight/2} 
        textAnchor="middle" fill="#60a5fa" fontSize="8" fontWeight="500" opacity="0.7"
        transform={`rotate(-90, ${leftRoomX + sideRoomWidth + corridorWidth/2}, ${mapPadding + mapHeight/2})`}>
        WEST CORRIDOR
      </text>
      <text x={rightRoomX - corridorWidth/2} y={mapPadding + mapHeight/2} 
        textAnchor="middle" fill="#60a5fa" fontSize="8" fontWeight="500" opacity="0.7"
        transform={`rotate(90, ${rightRoomX - corridorWidth/2}, ${mapPadding + mapHeight/2})`}>
        EAST CORRIDOR
      </text>
      <text x={mapPadding + mapWidth/2} y={topRoomY + topRoomHeight + corridorWidth/2 + 3} 
        textAnchor="middle" fill="#60a5fa" fontSize="8" fontWeight="500" opacity="0.7">
        NORTH CORRIDOR
      </text>
      <text x={mapPadding + mapWidth/2} y={bottomAreaY - corridorWidth/2 + 3} 
        textAnchor="middle" fill="#60a5fa" fontSize="8" fontWeight="500" opacity="0.7">
        SOUTH CORRIDOR
      </text>
      
      {/* MRUH Central Library */}
      <rect
        x={libraryX}
        y={libraryY}
        width={libraryWidth}
        height={libraryHeight}
        fill="url(#libraryGradient)"
        stroke="#14b8a6"
        strokeWidth={2}
        rx={8}
      />
      <text
        x={libraryX + libraryWidth / 2}
        y={libraryY + libraryHeight / 2 - 10}
        textAnchor="middle"
        fill="#5eead4"
        fontSize="14"
        fontWeight="bold"
      >
        MRUH CENTRAL
      </text>
      <text
        x={libraryX + libraryWidth / 2}
        y={libraryY + libraryHeight / 2 + 8}
        textAnchor="middle"
        fill="#5eead4"
        fontSize="14"
        fontWeight="bold"
      >
        LIBRARY
      </text>
      
      {/* Photography Dept inside Library */}
      <rect
        x={libraryX + 15}
        y={libraryY + 15}
        width={100}
        height={50}
        fill="#115e59"
        stroke="#2dd4bf"
        strokeWidth={1.5}
        rx={4}
      />
      <text
        x={libraryX + 65}
        y={libraryY + 35}
        textAnchor="middle"
        fill="#99f6e4"
        fontSize="7"
        fontWeight="600"
      >
        Dept. of
      </text>
      <text
        x={libraryX + 65}
        y={libraryY + 47}
        textAnchor="middle"
        fill="#99f6e4"
        fontSize="7"
        fontWeight="600"
      >
        Photography
      </text>

      {/* ===== NORTH SIDE ROOMS (Left to Right) ===== */}
      {/* Room 2-011 (NW Corner) */}
      <Room
        x={leftRoomX} y={topRoomY} width={topRoomWidth} height={topRoomHeight}
        label="Room 2-011"
        isStart={startNode === 'room_2011'}
        isEnd={endNode === 'room_2011'}
        isSelected={selectedNode === 'room_2011'}
        isOnPath={isOnPath('room_2011')}
        onClick={() => onNodeClick?.('room_2011')}
      />
      {/* Room 2-010 */}
      <Room
        x={leftRoomX + topRoomWidth + 15} y={topRoomY} width={topRoomWidth} height={topRoomHeight}
        label="Room 2-010"
        isStart={startNode === 'room_2010'}
        isEnd={endNode === 'room_2010'}
        isSelected={selectedNode === 'room_2010'}
        isOnPath={isOnPath('room_2010')}
        onClick={() => onNodeClick?.('room_2010')}
      />
      {/* Ladies Washroom */}
      <Room
        x={leftRoomX + 2*(topRoomWidth + 15)} y={topRoomY} width={topRoomWidth} height={topRoomHeight}
        label="Ladies" subLabel="Washroom"
        isStart={startNode === 'ladies_washroom'}
        isEnd={endNode === 'ladies_washroom'}
        isSelected={selectedNode === 'ladies_washroom'}
        isOnPath={isOnPath('ladies_washroom')}
        onClick={() => onNodeClick?.('ladies_washroom')}
      />
      {/* Gents Washroom */}
      <Room
        x={leftRoomX + 3*(topRoomWidth + 15)} y={topRoomY} width={topRoomWidth} height={topRoomHeight}
        label="Gents" subLabel="Washroom"
        isStart={startNode === 'gents_washroom'}
        isEnd={endNode === 'gents_washroom'}
        isSelected={selectedNode === 'gents_washroom'}
        isOnPath={isOnPath('gents_washroom')}
        onClick={() => onNodeClick?.('gents_washroom')}
      />
      {/* Room 2-009 */}
      <Room
        x={leftRoomX + 4*(topRoomWidth + 15)} y={topRoomY} width={topRoomWidth} height={topRoomHeight}
        label="Room 2-009"
        isStart={startNode === 'room_2009'}
        isEnd={endNode === 'room_2009'}
        isSelected={selectedNode === 'room_2009'}
        isOnPath={isOnPath('room_2009')}
        onClick={() => onNodeClick?.('room_2009')}
      />
      {/* Room 2-008 (NE Corner) */}
      <Room
        x={rightRoomX - 15} y={topRoomY} width={topRoomWidth} height={topRoomHeight}
        label="Room 2-008"
        isStart={startNode === 'room_2008'}
        isEnd={endNode === 'room_2008'}
        isSelected={selectedNode === 'room_2008'}
        isOnPath={isOnPath('room_2008')}
        onClick={() => onNodeClick?.('room_2008')}
      />

      {/* ===== WEST SIDE ROOMS (Top to Bottom, excluding 2-011) ===== */}
      {/* Room 2-012 */}
      <Room
        x={leftRoomX} y={topRoomY + topRoomHeight + corridorWidth + 10} width={sideRoomWidth} height={sideRoomHeight}
        label="Room" subLabel="2-012"
        isStart={startNode === 'room_2012'}
        isEnd={endNode === 'room_2012'}
        isSelected={selectedNode === 'room_2012'}
        isOnPath={isOnPath('room_2012')}
        onClick={() => onNodeClick?.('room_2012')}
      />
      {/* Room 2-013 */}
      <Room
        x={leftRoomX} y={topRoomY + topRoomHeight + corridorWidth + 10 + sideRoomHeight + 8} width={sideRoomWidth} height={sideRoomHeight}
        label="Room" subLabel="2-013"
        isStart={startNode === 'room_2013'}
        isEnd={endNode === 'room_2013'}
        isSelected={selectedNode === 'room_2013'}
        isOnPath={isOnPath('room_2013')}
        onClick={() => onNodeClick?.('room_2013')}
      />
      {/* Room 2-014 */}
      <Room
        x={leftRoomX} y={topRoomY + topRoomHeight + corridorWidth + 10 + 2*(sideRoomHeight + 8)} width={sideRoomWidth} height={sideRoomHeight}
        label="Room" subLabel="2-014"
        isStart={startNode === 'room_2014'}
        isEnd={endNode === 'room_2014'}
        isSelected={selectedNode === 'room_2014'}
        isOnPath={isOnPath('room_2014')}
        onClick={() => onNodeClick?.('room_2014')}
      />
      {/* Room 2-015 */}
      <Room
        x={leftRoomX} y={topRoomY + topRoomHeight + corridorWidth + 10 + 3*(sideRoomHeight + 8)} width={sideRoomWidth} height={sideRoomHeight}
        label="Room" subLabel="2-015"
        isStart={startNode === 'room_2015'}
        isEnd={endNode === 'room_2015'}
        isSelected={selectedNode === 'room_2015'}
        isOnPath={isOnPath('room_2015')}
        onClick={() => onNodeClick?.('room_2015')}
      />
      {/* Dean Room */}
      <Room
        x={leftRoomX} y={bottomAreaY - corridorWidth - sideRoomHeight - 5} width={sideRoomWidth} height={sideRoomHeight}
        label="Dean" subLabel="Room"
        isStart={startNode === 'dean_room'}
        isEnd={endNode === 'dean_room'}
        isSelected={selectedNode === 'dean_room'}
        isOnPath={isOnPath('dean_room')}
        onClick={() => onNodeClick?.('dean_room')}
      />

      {/* ===== EAST SIDE ROOMS (Top to Bottom, excluding 2-008) ===== */}
      {/* Room 2-007 */}
      <Room
        x={rightRoomX} y={topRoomY + topRoomHeight + corridorWidth + 10} width={sideRoomWidth} height={sideRoomHeight}
        label="Room" subLabel="2-007"
        isStart={startNode === 'room_2007'}
        isEnd={endNode === 'room_2007'}
        isSelected={selectedNode === 'room_2007'}
        isOnPath={isOnPath('room_2007')}
        onClick={() => onNodeClick?.('room_2007')}
      />
      {/* Room 2-006 */}
      <Room
        x={rightRoomX} y={topRoomY + topRoomHeight + corridorWidth + 10 + sideRoomHeight + 8} width={sideRoomWidth} height={sideRoomHeight}
        label="Room" subLabel="2-006"
        isStart={startNode === 'room_2006'}
        isEnd={endNode === 'room_2006'}
        isSelected={selectedNode === 'room_2006'}
        isOnPath={isOnPath('room_2006')}
        onClick={() => onNodeClick?.('room_2006')}
      />
      {/* Room 2-005 */}
      <Room
        x={rightRoomX} y={topRoomY + topRoomHeight + corridorWidth + 10 + 2*(sideRoomHeight + 8)} width={sideRoomWidth} height={sideRoomHeight}
        label="Room" subLabel="2-005"
        isStart={startNode === 'room_2005'}
        isEnd={endNode === 'room_2005'}
        isSelected={selectedNode === 'room_2005'}
        isOnPath={isOnPath('room_2005')}
        onClick={() => onNodeClick?.('room_2005')}
      />
      {/* Room 2-004 */}
      <Room
        x={rightRoomX} y={topRoomY + topRoomHeight + corridorWidth + 10 + 3*(sideRoomHeight + 8)} width={sideRoomWidth} height={sideRoomHeight}
        label="Room" subLabel="2-004"
        isStart={startNode === 'room_2004'}
        isEnd={endNode === 'room_2004'}
        isSelected={selectedNode === 'room_2004'}
        isOnPath={isOnPath('room_2004')}
        onClick={() => onNodeClick?.('room_2004')}
      />
      {/* Staff Room */}
      <Room
        x={rightRoomX} y={bottomAreaY - corridorWidth - sideRoomHeight - 5} width={sideRoomWidth} height={sideRoomHeight}
        label="Staff" subLabel="Room"
        isStart={startNode === 'staff_room'}
        isEnd={endNode === 'staff_room'}
        isSelected={selectedNode === 'staff_room'}
        isOnPath={isOnPath('staff_room')}
        onClick={() => onNodeClick?.('staff_room')}
      />

      {/* ===== SOUTH SIDE (Bottom) ===== */}
      {/* Admin Office */}
      <Room
        x={leftRoomX} y={bottomAreaY} width={bottomRoomWidth} height={bottomRoomHeight}
        label="Admin Office"
        isStart={startNode === 'admin_office'}
        isEnd={endNode === 'admin_office'}
        isSelected={selectedNode === 'admin_office'}
        isOnPath={isOnPath('admin_office')}
        onClick={() => onNodeClick?.('admin_office')}
      />
      
      {/* Entrance */}
      <g onClick={() => onNodeClick?.('entrance')} style={{ cursor: 'pointer' }}>
        <rect
          x={mapPadding + mapWidth/2 - 60}
          y={bottomAreaY}
          width={120}
          height={bottomRoomHeight}
          fill={startNode === 'entrance' ? '#052e16' : endNode === 'entrance' ? '#450a0a' : '#0c4a6e'}
          stroke={startNode === 'entrance' ? '#22c55e' : endNode === 'entrance' ? '#ef4444' : '#0ea5e9'}
          strokeWidth={startNode === 'entrance' || endNode === 'entrance' ? 3 : 2}
          rx={6}
        />
        <text
          x={mapPadding + mapWidth/2}
          y={bottomAreaY + 25}
          textAnchor="middle"
          fill={startNode === 'entrance' ? '#86efac' : endNode === 'entrance' ? '#fca5a5' : '#7dd3fc'}
          fontSize="12"
          fontWeight="bold"
        >
          ENTRANCE
        </text>
        <text
          x={mapPadding + mapWidth/2}
          y={bottomAreaY + 42}
          textAnchor="middle"
          fill="#38bdf8"
          fontSize="8"
        >
          Main Entry
        </text>
        {/* Entry Arrow */}
        <path
          d={`M ${mapPadding + mapWidth/2} ${bottomAreaY + bottomRoomHeight + 25} L ${mapPadding + mapWidth/2} ${bottomAreaY + bottomRoomHeight + 5}`}
          stroke="#0ea5e9"
          strokeWidth={3}
          markerEnd="url(#arrowhead)"
        />
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#0ea5e9" />
          </marker>
        </defs>
      </g>

      {/* Auditorium */}
      <Room
        x={rightRoomX - 50} y={bottomAreaY} width={bottomRoomWidth} height={bottomRoomHeight}
        label="Auditorium"
        isStart={startNode === 'auditorium'}
        isEnd={endNode === 'auditorium'}
        isSelected={selectedNode === 'auditorium'}
        isOnPath={isOnPath('auditorium')}
        onClick={() => onNodeClick?.('auditorium')}
      />
      
      {/* Navigation Path */}
      {highlightedPath.length >= 2 && (
        <>
          {/* Path glow effect */}
          <path
            d={getPathD()}
            fill="none"
            stroke="url(#pathGradient)"
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.3}
            filter="url(#strongGlow)"
          />
          {/* Main path */}
          <path
            d={getPathD()}
            fill="none"
            stroke="url(#pathGradient)"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="12 6"
            filter="url(#glow)"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-36"
              dur="1s"
              repeatCount="indefinite"
            />
          </path>
        </>
      )}

      {/* Start and End Markers */}
      {startNode && (
        <g>
          {(() => {
            const node = nodes.find((n: NavigationNode) => n.id === startNode);
            if (!node) return null;
            const x = 50 + (node.x / 800) * 700;
            const y = 30 + (node.y / 600) * 540;
            return (
              <>
                <circle cx={x} cy={y} r={18} fill="#22c55e" opacity={0.2} filter="url(#strongGlow)">
                  <animate attributeName="r" values="18;24;18" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx={x} cy={y} r={12} fill="#22c55e" stroke="#86efac" strokeWidth={2} />
                <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="10" fontWeight="bold">S</text>
              </>
            );
          })()}
        </g>
      )}
      
      {endNode && endNode !== startNode && (
        <g>
          {(() => {
            const node = nodes.find((n: NavigationNode) => n.id === endNode);
            if (!node) return null;
            const x = 50 + (node.x / 800) * 700;
            const y = 30 + (node.y / 600) * 540;
            return (
              <>
                <circle cx={x} cy={y} r={18} fill="#ef4444" opacity={0.2} filter="url(#strongGlow)">
                  <animate attributeName="r" values="18;24;18" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx={x} cy={y} r={12} fill="#ef4444" stroke="#fca5a5" strokeWidth={2} />
                <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="10" fontWeight="bold">E</text>
              </>
            );
          })()}
        </g>
      )}

      {/* Compass */}
      <g transform="translate(755, 50)">
        <circle cx="0" cy="0" r="25" fill="#1e293b" stroke="#475569" strokeWidth={1.5} />
        <text x="0" y="-10" textAnchor="middle" fill="#22d3ee" fontSize="12" fontWeight="bold">N</text>
        <text x="0" y="16" textAnchor="middle" fill="#64748b" fontSize="8">S</text>
        <text x="-12" y="3" textAnchor="middle" fill="#64748b" fontSize="8">W</text>
        <text x="12" y="3" textAnchor="middle" fill="#64748b" fontSize="8">E</text>
        <polygon points="0,-6 -3,2 0,0 3,2" fill="#22d3ee" />
        <polygon points="0,6 -3,-2 0,0 3,-2" fill="#64748b" />
      </g>
    </svg>
  );
}
