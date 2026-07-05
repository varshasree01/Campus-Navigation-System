// Navigation Node Types
export interface NavigationNode {
  id: string;
  name: string;
  type: 'entrance' | 'corridor' | 'junction' | 'room' | 'landmark' | 'door';
  x: number;
  y: number;
  floor: number;
  restricted?: boolean;
  description?: string;
}

// Navigation Edge (connection between nodes)
export interface NavigationEdge {
  from: string;
  to: string;
  distance: number; // Distance in METERS (real-world)
  bidirectional: boolean;
  accessible?: boolean;
}

// ============================================
// FLOOR DIMENSIONS (for reference)
// ============================================
// Based on a typical university building floor:
// - Total floor dimensions: ~60m x 40m
// - Central library: ~30m x 20m
// - Corridor width: ~3m
// - Room depth: ~6m
// - Room width: ~5-8m
// ============================================

// ============================================
// NAVIGATION NODES - Accurate Floor Layout
// Coordinates are for visual representation
// Distances in edges are in REAL METERS
// ============================================

export const navigationNodes: NavigationNode[] = [
  // ============ ENTRANCE (SOUTH CENTER) ============
  {
    id: 'entrance',
    name: 'Main Entrance',
    type: 'entrance',
    x: 400,
    y: 565,
    floor: 0,
    description: 'Main entrance of the building - South side, center'
  },

  // ============ SOUTH CORRIDOR NODES ============
  {
    id: 'corridor_s_center',
    name: 'South Corridor Center',
    type: 'corridor',
    x: 400,
    y: 505,
    floor: 0
  },
  {
    id: 'corridor_sw',
    name: 'South-West Junction',
    type: 'junction',
    x: 105,
    y: 505,
    floor: 0
  },
  {
    id: 'corridor_se',
    name: 'South-East Junction',
    type: 'junction',
    x: 695,
    y: 505,
    floor: 0
  },

  // ============ WEST CORRIDOR NODES (North to South) ============
  {
    id: 'corridor_nw',
    name: 'North-West Junction',
    type: 'junction',
    x: 105,
    y: 115,
    floor: 0
  },
  {
    id: 'corridor_w1',
    name: 'West Corridor - Room 2-012',
    type: 'corridor',
    x: 105,
    y: 172,
    floor: 0
  },
  {
    id: 'corridor_w2',
    name: 'West Corridor - Room 2-013',
    type: 'corridor',
    x: 105,
    y: 247,
    floor: 0
  },
  {
    id: 'corridor_w3',
    name: 'West Corridor - Room 2-014',
    type: 'corridor',
    x: 105,
    y: 322,
    floor: 0
  },
  {
    id: 'corridor_w4',
    name: 'West Corridor - Room 2-015',
    type: 'corridor',
    x: 105,
    y: 397,
    floor: 0
  },
  {
    id: 'corridor_w5',
    name: 'West Corridor - Dean Room',
    type: 'corridor',
    x: 105,
    y: 462,
    floor: 0
  },

  // ============ EAST CORRIDOR NODES (North to South) ============
  {
    id: 'corridor_ne',
    name: 'North-East Junction',
    type: 'junction',
    x: 695,
    y: 115,
    floor: 0
  },
  {
    id: 'corridor_e1',
    name: 'East Corridor - Room 2-007',
    type: 'corridor',
    x: 695,
    y: 172,
    floor: 0
  },
  {
    id: 'corridor_e2',
    name: 'East Corridor - Room 2-006',
    type: 'corridor',
    x: 695,
    y: 247,
    floor: 0
  },
  {
    id: 'corridor_e3',
    name: 'East Corridor - Room 2-005',
    type: 'corridor',
    x: 695,
    y: 322,
    floor: 0
  },
  {
    id: 'corridor_e4',
    name: 'East Corridor - Room 2-004',
    type: 'corridor',
    x: 695,
    y: 397,
    floor: 0
  },
  {
    id: 'corridor_e5',
    name: 'East Corridor - Staff Room',
    type: 'corridor',
    x: 695,
    y: 462,
    floor: 0
  },

  // ============ NORTH CORRIDOR NODES (West to East) ============
  {
    id: 'corridor_n1',
    name: 'North Corridor - Room 2-010',
    type: 'corridor',
    x: 200,
    y: 115,
    floor: 0
  },
  {
    id: 'corridor_n2',
    name: 'North Corridor - Ladies Washroom',
    type: 'corridor',
    x: 310,
    y: 115,
    floor: 0
  },
  {
    id: 'corridor_n3',
    name: 'North Corridor - Gents Washroom',
    type: 'corridor',
    x: 490,
    y: 115,
    floor: 0
  },
  {
    id: 'corridor_n4',
    name: 'North Corridor - Room 2-009',
    type: 'corridor',
    x: 600,
    y: 115,
    floor: 0
  },

  // ============ NORTH SIDE ROOMS (West to East) ============
  {
    id: 'room_2011',
    name: 'Room 2-011',
    type: 'room',
    x: 65,
    y: 60,
    floor: 0,
    description: 'Room 2-011 - North-West corner, connected to both North and West corridors'
  },
  {
    id: 'room_2010',
    name: 'Room 2-010',
    type: 'room',
    x: 200,
    y: 60,
    floor: 0,
    description: 'Room 2-010 - East of Room 2-011 on North corridor'
  },
  {
    id: 'ladies_washroom',
    name: 'Ladies Washroom',
    type: 'room',
    x: 310,
    y: 60,
    floor: 0,
    description: 'Ladies Washroom - East of Room 2-010 on North corridor'
  },
  {
    id: 'gents_washroom',
    name: 'Gents Washroom',
    type: 'room',
    x: 490,
    y: 60,
    floor: 0,
    description: 'Gents Washroom - East of Ladies Washroom on North corridor'
  },
  {
    id: 'room_2009',
    name: 'Room 2-009',
    type: 'room',
    x: 600,
    y: 60,
    floor: 0,
    description: 'Room 2-009 - East of Gents Washroom on North corridor'
  },
  {
    id: 'room_2008',
    name: 'Room 2-008',
    type: 'room',
    x: 735,
    y: 60,
    floor: 0,
    description: 'Room 2-008 - North-East corner, connected to both North and East corridors'
  },

  // ============ WEST SIDE ROOMS (North to South) ============
  {
    id: 'room_2012',
    name: 'Room 2-012',
    type: 'room',
    x: 57,
    y: 172,
    floor: 0,
    description: 'Room 2-012 - Below Room 2-011 on West corridor'
  },
  {
    id: 'room_2013',
    name: 'Room 2-013',
    type: 'room',
    x: 57,
    y: 247,
    floor: 0,
    description: 'Room 2-013 - Below Room 2-012 on West corridor'
  },
  {
    id: 'room_2014',
    name: 'Room 2-014',
    type: 'room',
    x: 57,
    y: 322,
    floor: 0,
    description: 'Room 2-014 - Below Room 2-013 on West corridor'
  },
  {
    id: 'room_2015',
    name: 'Room 2-015',
    type: 'room',
    x: 57,
    y: 397,
    floor: 0,
    description: 'Room 2-015 - Below Room 2-014, near South-West corner'
  },
  {
    id: 'dean_room',
    name: 'Dean Room',
    type: 'room',
    x: 57,
    y: 462,
    floor: 0,
    restricted: true,
    description: 'Dean Room - Bottom of West corridor, just north of Admin Office'
  },

  // ============ EAST SIDE ROOMS (North to South) ============
  {
    id: 'room_2007',
    name: 'Room 2-007',
    type: 'room',
    x: 742,
    y: 172,
    floor: 0,
    description: 'Room 2-007 - Below Room 2-008 on East corridor'
  },
  {
    id: 'room_2006',
    name: 'Room 2-006',
    type: 'room',
    x: 742,
    y: 247,
    floor: 0,
    description: 'Room 2-006 - Below Room 2-007 on East corridor'
  },
  {
    id: 'room_2005',
    name: 'Room 2-005',
    type: 'room',
    x: 742,
    y: 322,
    floor: 0,
    description: 'Room 2-005 - Below Room 2-006 on East corridor'
  },
  {
    id: 'room_2004',
    name: 'Room 2-004',
    type: 'room',
    x: 742,
    y: 397,
    floor: 0,
    description: 'Room 2-004 - Below Room 2-005 on East corridor'
  },
  {
    id: 'staff_room',
    name: 'Staff Room',
    type: 'room',
    x: 742,
    y: 462,
    floor: 0,
    restricted: true,
    description: 'Staff Room - Bottom of East corridor, just north of Auditorium'
  },

  // ============ SOUTH SIDE LANDMARKS ============
  {
    id: 'admin_office',
    name: 'Admin Office',
    type: 'landmark',
    x: 100,
    y: 565,
    floor: 0,
    restricted: true,
    description: 'Admin Office - South-West corner, directly left (West) of Entrance'
  },
  {
    id: 'auditorium',
    name: 'Auditorium',
    type: 'landmark',
    x: 700,
    y: 565,
    floor: 0,
    description: 'Auditorium - South-East corner, directly right (East) of Entrance'
  },

  // ============ CENTRAL LIBRARY ============
  {
    id: 'library',
    name: 'MRUH Central Library',
    type: 'landmark',
    x: 400,
    y: 310,
    floor: 0,
    description: 'MRUH Central Library - Central landmark, not walkable through'
  },
  {
    id: 'library_entrance',
    name: 'Library Entrance',
    type: 'door',
    x: 400,
    y: 440,
    floor: 0,
    description: 'Library entrance from the inner corridor'
  },
  {
    id: 'photography_dept',
    name: 'Department of Photography',
    type: 'landmark',
    x: 260,
    y: 390,
    floor: 0,
    description: 'Dept. of Photography - Inside library, South-West side'
  }
];

// ============================================
// NAVIGATION EDGES - REALISTIC DISTANCES IN METERS
// ============================================
// Building assumptions:
// - Corridor width: 3m
// - Room entry: 2m from corridor center to room
// - Room spacing: 6m between room centers
// - Building width: ~60m (30m per wing from center)
// - Building depth: ~40m (entrance to back wall)
// ============================================

export const navigationEdges: NavigationEdge[] = [
  // ============ ENTRANCE TO SOUTH CORRIDOR ============
  // From entrance door to main corridor: ~5m
  { from: 'entrance', to: 'corridor_s_center', distance: 5, bidirectional: true },

  // ============ SOUTH CORRIDOR (Horizontal) ============
  // Corridor center to SW junction: ~25m (half building width)
  // Corridor center to SE junction: ~25m
  { from: 'corridor_s_center', to: 'corridor_sw', distance: 25, bidirectional: true },
  { from: 'corridor_s_center', to: 'corridor_se', distance: 25, bidirectional: true },
  
  // Admin Office and Auditorium: 3m from junction
  { from: 'corridor_sw', to: 'admin_office', distance: 3, bidirectional: true },
  { from: 'corridor_se', to: 'auditorium', distance: 3, bidirectional: true },

  // ============ WEST CORRIDOR (Vertical - South to North) ============
  // Junction to first room corridor point: ~4m
  { from: 'corridor_sw', to: 'corridor_w5', distance: 4, bidirectional: true },
  
  // Dean Room: 2m from corridor
  { from: 'corridor_w5', to: 'dean_room', distance: 2, bidirectional: true },
  
  // Between rooms: ~6m each
  { from: 'corridor_w5', to: 'corridor_w4', distance: 6, bidirectional: true },
  { from: 'corridor_w4', to: 'room_2015', distance: 2, bidirectional: true },
  
  { from: 'corridor_w4', to: 'corridor_w3', distance: 6, bidirectional: true },
  { from: 'corridor_w3', to: 'room_2014', distance: 2, bidirectional: true },
  
  { from: 'corridor_w3', to: 'corridor_w2', distance: 6, bidirectional: true },
  { from: 'corridor_w2', to: 'room_2013', distance: 2, bidirectional: true },
  
  { from: 'corridor_w2', to: 'corridor_w1', distance: 6, bidirectional: true },
  { from: 'corridor_w1', to: 'room_2012', distance: 2, bidirectional: true },
  
  // To NW junction: ~5m
  { from: 'corridor_w1', to: 'corridor_nw', distance: 5, bidirectional: true },
  
  // Room 2-011 at corner: 2m
  { from: 'corridor_nw', to: 'room_2011', distance: 2, bidirectional: true },

  // ============ EAST CORRIDOR (Vertical - South to North) ============
  // Mirror of west corridor
  { from: 'corridor_se', to: 'corridor_e5', distance: 4, bidirectional: true },
  
  { from: 'corridor_e5', to: 'staff_room', distance: 2, bidirectional: true },
  
  { from: 'corridor_e5', to: 'corridor_e4', distance: 6, bidirectional: true },
  { from: 'corridor_e4', to: 'room_2004', distance: 2, bidirectional: true },
  
  { from: 'corridor_e4', to: 'corridor_e3', distance: 6, bidirectional: true },
  { from: 'corridor_e3', to: 'room_2005', distance: 2, bidirectional: true },
  
  { from: 'corridor_e3', to: 'corridor_e2', distance: 6, bidirectional: true },
  { from: 'corridor_e2', to: 'room_2006', distance: 2, bidirectional: true },
  
  { from: 'corridor_e2', to: 'corridor_e1', distance: 6, bidirectional: true },
  { from: 'corridor_e1', to: 'room_2007', distance: 2, bidirectional: true },
  
  { from: 'corridor_e1', to: 'corridor_ne', distance: 5, bidirectional: true },
  
  { from: 'corridor_ne', to: 'room_2008', distance: 2, bidirectional: true },

  // ============ NORTH CORRIDOR (Horizontal - West to East) ============
  // Room 2-011 already connected to NW junction
  
  // NW to first room point: ~8m
  { from: 'corridor_nw', to: 'corridor_n1', distance: 8, bidirectional: true },
  { from: 'corridor_n1', to: 'room_2010', distance: 2, bidirectional: true },
  
  // Between rooms on north corridor: ~8m each
  { from: 'corridor_n1', to: 'corridor_n2', distance: 8, bidirectional: true },
  { from: 'corridor_n2', to: 'ladies_washroom', distance: 2, bidirectional: true },
  
  // Ladies to Gents: ~12m (they're separated)
  { from: 'corridor_n2', to: 'corridor_n3', distance: 12, bidirectional: true },
  { from: 'corridor_n3', to: 'gents_washroom', distance: 2, bidirectional: true },
  
  { from: 'corridor_n3', to: 'corridor_n4', distance: 8, bidirectional: true },
  { from: 'corridor_n4', to: 'room_2009', distance: 2, bidirectional: true },
  
  // To NE junction: ~8m
  { from: 'corridor_n4', to: 'corridor_ne', distance: 8, bidirectional: true },

  // ============ LIBRARY ACCESS ============
  // Library entrance from south corridor center: ~6m
  { from: 'corridor_s_center', to: 'library_entrance', distance: 6, bidirectional: true },
  
  // Library entrance to main library area: ~10m
  { from: 'library_entrance', to: 'library', distance: 10, bidirectional: true },
  
  // Library to Photography dept: ~8m
  { from: 'library', to: 'photography_dept', distance: 8, bidirectional: true }
];

// ============================================
// LOCATION ALIASES FOR NLP
// ============================================

export const locationAliases: Record<string, string[]> = {
  'entrance': ['entrance', 'main entrance', 'entry', 'front door', 'main door', 'building entrance', 'start', 'exit', 'main gate', 'entry point'],
  
  // North Side Rooms (West to East)
  'room_2011': ['room 2011', 'room 2-011', '2011', '2-011', 'r2011', 'room11', '2011 room', 'room 11'],
  'room_2010': ['room 2010', 'room 2-010', '2010', '2-010', 'r2010', 'room10', '2010 room', 'room 10'],
  'room_2009': ['room 2009', 'room 2-009', '2009', '2-009', 'r2009', 'room9', '2009 room', 'room 9'],
  'room_2008': ['room 2008', 'room 2-008', '2008', '2-008', 'r2008', 'room8', '2008 room', 'room 8'],
  
  // West Side Rooms (North to South)
  'room_2012': ['room 2012', 'room 2-012', '2012', '2-012', 'r2012', 'room12', '2012 room', 'room 12'],
  'room_2013': ['room 2013', 'room 2-013', '2013', '2-013', 'r2013', 'room13', '2013 room', 'room 13'],
  'room_2014': ['room 2014', 'room 2-014', '2014', '2-014', 'r2014', 'room14', '2014 room', 'room 14'],
  'room_2015': ['room 2015', 'room 2-015', '2015', '2-015', 'r2015', 'room15', '2015 room', 'room 15'],
  
  // East Side Rooms (North to South)
  'room_2007': ['room 2007', 'room 2-007', '2007', '2-007', 'r2007', 'room7', '2007 room', 'room 7'],
  'room_2006': ['room 2006', 'room 2-006', '2006', '2-006', 'r2006', 'room6', '2006 room', 'room 6'],
  'room_2005': ['room 2005', 'room 2-005', '2005', '2-005', 'r2005', 'room5', '2005 room', 'room 5'],
  'room_2004': ['room 2004', 'room 2-004', '2004', '2-004', 'r2004', 'room4', '2004 room', 'room 4'],
  
  // Special Rooms
  'dean_room': ['dean room', 'dean', 'deans room', "dean's room", 'dean office', "dean's office", 'deans office'],
  'staff_room': ['staff room', 'staff', 'staffroom', 'staff area', 'teachers room', 'faculty room'],
  
  // Washrooms
  'ladies_washroom': ['ladies washroom', 'ladies toilet', 'ladies restroom', 'women washroom', 'women toilet', 'female washroom', 'ladies wc', 'ladies bathroom', 'women restroom', 'ladies', 'female restroom'],
  'gents_washroom': ['gents washroom', 'gents toilet', 'gents restroom', 'men washroom', 'men toilet', 'male washroom', 'gents wc', 'gents bathroom', 'mens restroom', 'boys washroom', 'gents', 'male restroom'],
  
  // Landmarks
  'library': ['library', 'central library', 'mruh library', 'mruh central library', 'main library', 'reading room', 'study area'],
  'photography_dept': ['photography', 'photography dept', 'photography department', 'dept of photography', 'department of photography', 'photo dept', 'photo department'],
  'admin_office': ['admin', 'admin office', 'administration', 'administrative office', 'office', 'admin room', 'administration office'],
  'auditorium': ['auditorium', 'audi', 'hall', 'event hall', 'main hall', 'assembly hall', 'auditorium hall']
};

// Helper function to find node ID from alias
export function findNodeIdByAlias(input: string): string | null {
  const normalizedInput = input.toLowerCase().trim();
  
  for (const [nodeId, aliases] of Object.entries(locationAliases)) {
    if (aliases.some(alias => normalizedInput.includes(alias) || alias.includes(normalizedInput))) {
      return nodeId;
    }
  }
  
  // Direct node ID match
  const node = navigationNodes.find(n => 
    n.id.toLowerCase() === normalizedInput || 
    n.name.toLowerCase() === normalizedInput
  );
  
  return node?.id || null;
}

// Get all navigable locations (for dropdown)
export function getAllLocations(): { id: string; name: string; type: string }[] {
  return navigationNodes
    .filter(node => node.type === 'room' || node.type === 'landmark' || node.type === 'entrance')
    .map(node => ({
      id: node.id,
      name: node.name,
      type: node.type
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

// Navigation Graph Interface
export interface NavigationGraph {
  nodes: Map<string, NavigationNode>;
  edges: Map<string, NavigationEdge[]>;
  getNode: (id: string) => NavigationNode | undefined;
  getNeighbors: (id: string) => { nodeId: string; distance: number }[];
}

// Build navigation graph from nodes and edges
export function buildNavigationGraph(): NavigationGraph {
  const nodesMap = new Map<string, NavigationNode>();
  const edgesMap = new Map<string, NavigationEdge[]>();

  // Populate nodes
  navigationNodes.forEach(node => {
    nodesMap.set(node.id, node);
    edgesMap.set(node.id, []);
  });

  // Populate edges
  navigationEdges.forEach(edge => {
    const fromEdges = edgesMap.get(edge.from) || [];
    fromEdges.push(edge);
    edgesMap.set(edge.from, fromEdges);

    if (edge.bidirectional) {
      const toEdges = edgesMap.get(edge.to) || [];
      toEdges.push({
        from: edge.to,
        to: edge.from,
        distance: edge.distance,
        bidirectional: edge.bidirectional
      });
      edgesMap.set(edge.to, toEdges);
    }
  });

  return {
    nodes: nodesMap,
    edges: edgesMap,
    getNode: (id: string) => nodesMap.get(id),
    getNeighbors: (id: string) => {
      const nodeEdges = edgesMap.get(id) || [];
      return nodeEdges.map(e => ({
        nodeId: e.to,
        distance: e.distance
      }));
    }
  };
}
