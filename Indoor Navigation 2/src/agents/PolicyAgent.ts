// ============================================================================
// POLICY AGENT - Access Control & Restrictions Management
// ============================================================================

import { NavigationGraph, NavigationNode } from '../data/navigationGraph';

export interface AccessPolicy {
  nodeId: string;
  restricted: boolean;
  reason?: string;
  allowedRoles?: string[];
  temporaryBlock?: boolean;
  blockReason?: string;
}

export interface PolicyCheckResult {
  allowed: boolean;
  message: string;
  alternativeNodes?: string[];
}

export class PolicyAgent {
  private graph: NavigationGraph;
  private temporaryBlocks: Map<string, string> = new Map(); // nodeId -> reason
  private userRole: string = 'visitor';
  
  constructor(graph: NavigationGraph) {
    this.graph = graph;
  }
  
  // Set user role for access control
  public setUserRole(role: string): void {
    this.userRole = role;
  }
  
  // Add temporary block to a node
  public addTemporaryBlock(nodeId: string, reason: string): void {
    this.temporaryBlocks.set(nodeId, reason);
  }
  
  // Remove temporary block
  public removeTemporaryBlock(nodeId: string): void {
    this.temporaryBlocks.delete(nodeId);
  }
  
  // Clear all temporary blocks
  public clearAllBlocks(): void {
    this.temporaryBlocks.clear();
  }
  
  // Get all blocked nodes
  public getBlockedNodes(): string[] {
    return Array.from(this.temporaryBlocks.keys());
  }
  
  // Check if access is allowed to a node
  public checkAccess(nodeId: string): PolicyCheckResult {
    const node = this.graph.nodes.get(nodeId);
    
    if (!node) {
      return {
        allowed: false,
        message: 'Location not found in the system.'
      };
    }
    
    // Check temporary blocks first
    if (this.temporaryBlocks.has(nodeId)) {
      const reason = this.temporaryBlocks.get(nodeId);
      return {
        allowed: false,
        message: `This area is temporarily blocked: ${reason}`,
        alternativeNodes: this.findAlternatives(node)
      };
    }
    
    // Check permanent restrictions
    if (node.restricted) {
      const roleBasedAccess = this.checkRoleAccess(nodeId);
      if (!roleBasedAccess) {
        return {
          allowed: false,
          message: `${node.name} is a restricted area. Access requires special permission.`,
          alternativeNodes: this.findAlternatives(node)
        };
      }
    }
    
    return {
      allowed: true,
      message: 'Access granted.'
    };
  }
  
  // Check role-based access
  private checkRoleAccess(nodeId: string): boolean {
    const rolePermissions: Record<string, string[]> = {
      'admin': ['admin_office', 'dean_room', 'staff_room'],
      'staff': ['staff_room', 'dean_room'],
      'faculty': ['staff_room'],
      'student': [],
      'visitor': []
    };
    
    const allowedNodes = rolePermissions[this.userRole] || [];
    return allowedNodes.includes(nodeId);
  }
  
  // Find alternative nodes of similar type
  private findAlternatives(node: NavigationNode): string[] {
    const alternatives: string[] = [];
    
    for (const [id, n] of this.graph.nodes) {
      if (id !== node.id && 
          n.type === node.type && 
          !n.restricted &&
          !this.temporaryBlocks.has(id)) {
        alternatives.push(id);
      }
    }
    
    return alternatives.slice(0, 3);
  }
  
  // Get node restriction info
  public getRestrictionInfo(nodeId: string): AccessPolicy {
    const node = this.graph.nodes.get(nodeId);
    
    if (!node) {
      return {
        nodeId,
        restricted: true,
        reason: 'Node not found'
      };
    }
    
    const policy: AccessPolicy = {
      nodeId,
      restricted: node.restricted || false,
      reason: node.restricted ? this.getRestrictionReason(nodeId) : undefined,
      allowedRoles: node.restricted ? this.getAllowedRoles(nodeId) : undefined,
      temporaryBlock: this.temporaryBlocks.has(nodeId),
      blockReason: this.temporaryBlocks.get(nodeId)
    };
    
    return policy;
  }
  
  private getRestrictionReason(nodeId: string): string {
    const reasons: Record<string, string> = {
      'admin_office': 'Administrative area - Staff only',
      'dean_room': 'Dean\'s Office - Appointment required',
      'staff_room': 'Staff area - Faculty and staff only'
    };
    
    return reasons[nodeId] || 'Restricted area';
  }
  
  private getAllowedRoles(nodeId: string): string[] {
    const roleMap: Record<string, string[]> = {
      'admin_office': ['admin'],
      'dean_room': ['admin', 'staff', 'faculty'],
      'staff_room': ['admin', 'staff', 'faculty']
    };
    
    return roleMap[nodeId] || [];
  }
  
  // Validate entire path for restrictions
  public validatePath(path: string[]): { valid: boolean; blockedAt?: string; message: string } {
    for (const nodeId of path) {
      const check = this.checkAccess(nodeId);
      if (!check.allowed) {
        return {
          valid: false,
          blockedAt: nodeId,
          message: check.message
        };
      }
    }
    
    return {
      valid: true,
      message: 'Path is clear.'
    };
  }
}
