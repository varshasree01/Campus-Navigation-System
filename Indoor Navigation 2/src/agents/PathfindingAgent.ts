// ============================================================================
// ROUTING AGENT - A* Pathfinding Implementation
// ============================================================================

import { NavigationGraph, NavigationNode } from '../data/navigationGraph';

export interface PathResult {
  path: string[];
  totalDistance: number;
  success: boolean;
  error?: string;
}

interface AStarNode {
  id: string;
  g: number; // Cost from start
  h: number; // Heuristic (estimated cost to goal)
  f: number; // Total cost (g + h)
  parent: string | null;
}

// ============================================================================
// A* PATHFINDING ALGORITHM
// ============================================================================

export class PathfindingAgent {
  private graph: NavigationGraph;
  private blockedNodes: Set<string> = new Set();
  
  constructor(graph: NavigationGraph) {
    this.graph = graph;
  }
  
  // Euclidean distance heuristic
  private heuristic(nodeA: NavigationNode, nodeB: NavigationNode): number {
    const dx = nodeA.x - nodeB.x;
    const dy = nodeA.y - nodeB.y;
    return Math.sqrt(dx * dx + dy * dy) * 0.02; // Scale factor
  }
  
  // Set blocked nodes for dynamic re-routing
  public setBlockedNodes(blocked: string[]): void {
    this.blockedNodes = new Set(blocked);
  }
  
  // Clear blocked nodes
  public clearBlockedNodes(): void {
    this.blockedNodes.clear();
  }
  
  // Check if a node is accessible
  private isAccessible(nodeId: string): boolean {
    if (this.blockedNodes.has(nodeId)) return false;
    return true; // All nodes are accessible unless blocked
  }
  
  // A* Algorithm implementation
  public findPath(startId: string, goalId: string, allowRestricted: boolean = false): PathResult {
    const startNode = this.graph.nodes.get(startId);
    const goalNode = this.graph.nodes.get(goalId);
    
    if (!startNode) {
      return { path: [], totalDistance: 0, success: false, error: `Start location "${startId}" not found` };
    }
    
    if (!goalNode) {
      return { path: [], totalDistance: 0, success: false, error: `Destination "${goalId}" not found` };
    }
    
    if (!this.isAccessible(startId)) {
      return { path: [], totalDistance: 0, success: false, error: `Start location "${startNode.name}" is currently blocked` };
    }
    
    if (!this.isAccessible(goalId)) {
      return { path: [], totalDistance: 0, success: false, error: `Destination "${goalNode.name}" is currently blocked` };
    }
    
    if (goalNode.restricted && !allowRestricted) {
      return { 
        path: [], 
        totalDistance: 0, 
        success: false, 
        error: `"${goalNode.name}" is a restricted area. Special permission may be required.` 
      };
    }
    
    // Initialize data structures
    const openSet = new Map<string, AStarNode>();
    const closedSet = new Set<string>();
    const cameFrom = new Map<string, string>();
    const gScore = new Map<string, number>();
    
    // Initialize start node
    const startAStarNode: AStarNode = {
      id: startId,
      g: 0,
      h: this.heuristic(startNode, goalNode),
      f: this.heuristic(startNode, goalNode),
      parent: null
    };
    
    openSet.set(startId, startAStarNode);
    gScore.set(startId, 0);
    
    while (openSet.size > 0) {
      // Find node with lowest f score
      let currentId = '';
      let lowestF = Infinity;
      
      for (const [id, node] of openSet) {
        if (node.f < lowestF) {
          lowestF = node.f;
          currentId = id;
        }
      }
      
      // Goal reached
      if (currentId === goalId) {
        return this.reconstructPath(cameFrom, currentId, gScore.get(goalId) || 0);
      }
      
      const current = openSet.get(currentId)!;
      openSet.delete(currentId);
      closedSet.add(currentId);
      
      // Get neighbors using graph method
      const neighbors = this.graph.getNeighbors(currentId);
      
      for (const neighbor of neighbors) {
        if (closedSet.has(neighbor.nodeId)) continue;
        if (!this.isAccessible(neighbor.nodeId)) continue;
        
        const neighborNode = this.graph.nodes.get(neighbor.nodeId);
        if (!neighborNode) continue;
        
        // Skip restricted nodes unless allowed (but allow as intermediate)
        if (neighborNode.restricted && !allowRestricted && neighbor.nodeId === goalId) {
          continue;
        }
        
        const tentativeG = current.g + neighbor.distance;
        const existingG = gScore.get(neighbor.nodeId) ?? Infinity;
        
        if (tentativeG < existingG) {
          cameFrom.set(neighbor.nodeId, currentId);
          gScore.set(neighbor.nodeId, tentativeG);
          
          const h = this.heuristic(neighborNode, goalNode);
          const f = tentativeG + h;
          
          openSet.set(neighbor.nodeId, {
            id: neighbor.nodeId,
            g: tentativeG,
            h,
            f,
            parent: currentId
          });
        }
      }
    }
    
    return { 
      path: [], 
      totalDistance: 0, 
      success: false, 
      error: 'No path found. The destination may be unreachable.' 
    };
  }
  
  // Reconstruct path from A* result
  private reconstructPath(cameFrom: Map<string, string>, current: string, totalDistance: number): PathResult {
    const path: string[] = [current];
    
    while (cameFrom.has(current)) {
      current = cameFrom.get(current)!;
      path.unshift(current);
    }
    
    return { path, totalDistance, success: true };
  }
  
  // Find alternative paths (for suggestions)
  public findAlternativePaths(startId: string, goalId: string, count: number = 3): PathResult[] {
    const results: PathResult[] = [];
    const blockedCombinations: string[][] = [[]];
    
    for (let i = 0; i < count; i++) {
      this.setBlockedNodes(blockedCombinations[i] || []);
      const result = this.findPath(startId, goalId, true);
      
      if (result.success) {
        results.push(result);
        
        // Block middle node for next iteration
        if (result.path.length > 2) {
          const middleIndex = Math.floor(result.path.length / 2);
          const newBlocked = [...(blockedCombinations[i] || []), result.path[middleIndex]];
          blockedCombinations.push(newBlocked);
        }
      }
    }
    
    this.clearBlockedNodes();
    return results;
  }
}
