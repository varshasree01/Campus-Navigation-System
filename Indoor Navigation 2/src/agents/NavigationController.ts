// ============================================================================
// NAVIGATION CONTROLLER - Orchestrates All Agents
// ============================================================================

import { buildNavigationGraph, NavigationGraph, navigationEdges } from '../data/navigationGraph';
import { PathfindingAgent, PathResult } from './PathfindingAgent';
import { InstructionAgent, NavigationInstructions } from './InstructionAgent';
import { NLPAgent, ParsedQuery } from './NLPAgent';
import { PolicyAgent, PolicyCheckResult } from './PolicyAgent';

export interface NavigationResponse {
  success: boolean;
  query: ParsedQuery;
  pathResult?: PathResult;
  instructions?: NavigationInstructions;
  policyCheck?: PolicyCheckResult;
  errorMessage?: string;
  message?: string;
  suggestions?: string[];
}

export interface LocationInfo {
  id: string;
  name: string;
  type: string;
  accessible: boolean;
  restricted: boolean;
  description?: string;
}

export class NavigationController {
  private graph: NavigationGraph;
  private pathfindingAgent: PathfindingAgent;
  private instructionAgent: InstructionAgent;
  private nlpAgent: NLPAgent;
  private policyAgent: PolicyAgent;
  
  constructor() {
    this.graph = buildNavigationGraph();
    this.pathfindingAgent = new PathfindingAgent(this.graph);
    this.instructionAgent = new InstructionAgent(this.graph);
    this.nlpAgent = new NLPAgent();
    this.policyAgent = new PolicyAgent(this.graph);
  }
  
  // Main navigation query handler
  public processNavigationQuery(query: string): NavigationResponse {
    // Step 1: Parse the natural language query
    const parsedQuery = this.nlpAgent.parseQuery(query);
    
    // Step 2: Validate parsed query
    if (!parsedQuery.endLocation) {
      return {
        success: false,
        query: parsedQuery,
        errorMessage: 'Could not understand the destination. Please specify a valid location.',
        suggestions: this.nlpAgent.getAvailableDestinations().map(d => d.name).slice(0, 5)
      };
    }
    
    // Default start to entrance if not specified
    const startLocation = parsedQuery.startLocation || 'entrance';
    const endLocation = parsedQuery.endLocation;
    
    // Step 3: Check policy/restrictions
    const policyCheck = this.policyAgent.checkAccess(endLocation);
    
    // Step 4: Update blocked nodes in pathfinding
    const blockedNodes = this.policyAgent.getBlockedNodes();
    this.pathfindingAgent.setBlockedNodes(blockedNodes);
    
    // Step 5: Find path (allow restricted for display but warn)
    const pathResult = this.pathfindingAgent.findPath(startLocation, endLocation, true);
    
    if (!pathResult.success) {
      return {
        success: false,
        query: parsedQuery,
        pathResult,
        policyCheck,
        errorMessage: pathResult.error || 'Could not find a path to the destination.'
      };
    }
    
    // Step 6: Validate path through policy agent
    const pathValidation = this.policyAgent.validatePath(pathResult.path);
    
    // Step 7: Generate instructions
    const instructions = this.instructionAgent.generateInstructions(pathResult.path);
    
    // Step 8: Add warning if destination is restricted
    if (!policyCheck.allowed) {
      instructions.voiceNarrative = `⚠️ Note: ${policyCheck.message}\n\n${instructions.voiceNarrative}`;
    }
    
    if (!pathValidation.valid) {
      return {
        success: false,
        query: parsedQuery,
        pathResult,
        instructions,
        policyCheck,
        errorMessage: pathValidation.message
      };
    }
    
    return {
      success: true,
      query: parsedQuery,
      pathResult,
      instructions,
      policyCheck
    };
  }
  
  // Direct path finding (without NLP)
  public findPath(startId: string, endId: string): NavigationResponse {
    const policyCheck = this.policyAgent.checkAccess(endId);
    const blockedNodes = this.policyAgent.getBlockedNodes();
    this.pathfindingAgent.setBlockedNodes(blockedNodes);
    
    const pathResult = this.pathfindingAgent.findPath(startId, endId, true);
    
    if (!pathResult.success) {
      return {
        success: false,
        query: { startLocation: startId, endLocation: endId, intent: 'navigate', originalQuery: '', confidence: 1 },
        pathResult,
        policyCheck,
        errorMessage: pathResult.error
      };
    }
    
    const instructions = this.instructionAgent.generateInstructions(pathResult.path);
    
    return {
      success: true,
      query: { startLocation: startId, endLocation: endId, intent: 'navigate', originalQuery: '', confidence: 1 },
      pathResult,
      instructions,
      policyCheck
    };
  }
  
  // Get location information
  public getLocationInfo(locationId: string): LocationInfo | null {
    const node = this.graph.nodes.get(locationId);
    if (!node) return null;
    
    return {
      id: node.id,
      name: node.name,
      type: node.type,
      accessible: true, // All nodes are accessible unless blocked
      restricted: node.restricted || false,
      description: node.description
    };
  }
  
  // Get all locations
  public getAllLocations(): LocationInfo[] {
    const locations: LocationInfo[] = [];
    
    for (const [, node] of this.graph.nodes) {
      if (node.type === 'room' || node.type === 'landmark' || node.type === 'entrance') {
        locations.push({
          id: node.id,
          name: node.name,
          type: node.type,
          accessible: true,
          restricted: node.restricted || false,
          description: node.description
        });
      }
    }
    
    return locations.sort((a, b) => a.name.localeCompare(b.name));
  }
  
  // Block a corridor/area temporarily
  public blockArea(nodeId: string, reason: string): void {
    this.policyAgent.addTemporaryBlock(nodeId, reason);
  }
  
  // Unblock an area
  public unblockArea(nodeId: string): void {
    this.policyAgent.removeTemporaryBlock(nodeId);
  }
  
  // Get blocked areas
  public getBlockedAreas(): string[] {
    return this.policyAgent.getBlockedNodes();
  }
  
  // Clear all blocks
  public clearAllBlocks(): void {
    this.policyAgent.clearAllBlocks();
  }
  
  // Get graph data for visualization
  public getGraphData(): { nodes: Array<{ id: string; x: number; y: number; name: string; type: string; restricted: boolean }>; edges: Array<{ from: string; to: string; distance: number }> } {
    const nodes: Array<{ id: string; x: number; y: number; name: string; type: string; restricted: boolean }> = [];
    const edges: Array<{ from: string; to: string; distance: number }> = [];
    
    for (const [, node] of this.graph.nodes) {
      nodes.push({
        id: node.id,
        x: node.x,
        y: node.y,
        name: node.name,
        type: node.type,
        restricted: node.restricted || false
      });
    }
    
    // Use the imported navigationEdges directly
    for (const edge of navigationEdges) {
      edges.push({
        from: edge.from,
        to: edge.to,
        distance: edge.distance
      });
    }
    
    return { nodes, edges };
  }
  
  // Set user role
  public setUserRole(role: string): void {
    this.policyAgent.setUserRole(role);
  }
  
  // Navigate method (wrapper for findPath with async interface)
  public async navigate(startId: string, endId: string): Promise<NavigationResponse> {
    const result = this.findPath(startId, endId);
    return {
      ...result,
      message: result.success ? 'Route found successfully' : result.errorMessage
    };
  }
  
  // Process natural language query (async wrapper)
  public async processNaturalLanguageQuery(query: string): Promise<NavigationResponse> {
    const result = this.processNavigationQuery(query);
    return {
      ...result,
      message: result.success ? 'Route found successfully' : result.errorMessage
    };
  }
  
  // Static getInstance method
  public static getInstance(): NavigationController {
    return getNavigationController();
  }
}

// Singleton instance
let controllerInstance: NavigationController | null = null;

export function getNavigationController(): NavigationController {
  if (!controllerInstance) {
    controllerInstance = new NavigationController();
  }
  return controllerInstance;
}

// Force reset the singleton (useful after graph updates)
export function resetNavigationController(): NavigationController {
  controllerInstance = new NavigationController();
  return controllerInstance;
}

// Export for convenience
