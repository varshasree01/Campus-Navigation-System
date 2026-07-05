// ============================================================================
// NLP AGENT - Natural Language Processing for Navigation Queries
// ============================================================================

import { locationAliases, findNodeIdByAlias } from '../data/navigationGraph';

export interface ParsedQuery {
  startLocation: string | null;
  endLocation: string | null;
  intent: 'navigate' | 'locate' | 'info' | 'unknown';
  originalQuery: string;
  confidence: number;
}

export class NLPAgent {
  private aliases: Record<string, string[]>;
  
  constructor() {
    this.aliases = locationAliases;
  }
  
  // Parse navigation query
  public parseQuery(query: string): ParsedQuery {
    const normalizedQuery = query.toLowerCase().trim();
    
    // Detect intent
    const intent = this.detectIntent(normalizedQuery);
    
    // Extract locations
    const locations = this.extractLocations(normalizedQuery);
    
    return {
      startLocation: locations.start,
      endLocation: locations.end,
      intent,
      originalQuery: query,
      confidence: this.calculateConfidence(locations, intent)
    };
  }
  
  private detectIntent(query: string): 'navigate' | 'locate' | 'info' | 'unknown' {
    const navigatePatterns = [
      /take me/i,
      /how (do i|to) get/i,
      /navigate/i,
      /go to/i,
      /walk to/i,
      /direction/i,
      /route/i,
      /from .+ to/i,
      /path to/i,
      /way to/i,
      /reach/i,
      /find .+ way/i,
    ];
    
    const locatePatterns = [
      /where is/i,
      /locate/i,
      /find the/i,
      /location of/i,
      /show me/i,
    ];
    
    const infoPatterns = [
      /what is/i,
      /tell me about/i,
      /information/i,
      /details/i,
    ];
    
    for (const pattern of navigatePatterns) {
      if (pattern.test(query)) return 'navigate';
    }
    
    for (const pattern of locatePatterns) {
      if (pattern.test(query)) return 'locate';
    }
    
    for (const pattern of infoPatterns) {
      if (pattern.test(query)) return 'info';
    }
    
    // Default to navigate if locations are detected
    return 'unknown';
  }
  
  private extractLocations(query: string): { start: string | null; end: string | null } {
    let start: string | null = null;
    let end: string | null = null;
    
    // Pattern: "from X to Y"
    const fromToPattern = /from\s+(.+?)\s+to\s+(.+?)(?:\s*$|\s*[.,!?])/i;
    const fromToMatch = query.match(fromToPattern);
    
    if (fromToMatch) {
      start = this.resolveLocation(fromToMatch[1]);
      end = this.resolveLocation(fromToMatch[2]);
      return { start, end };
    }
    
    // Pattern: "to X from Y"
    const toFromPattern = /to\s+(.+?)\s+from\s+(.+?)(?:\s*$|\s*[.,!?])/i;
    const toFromMatch = query.match(toFromPattern);
    
    if (toFromMatch) {
      end = this.resolveLocation(toFromMatch[1]);
      start = this.resolveLocation(toFromMatch[2]);
      return { start, end };
    }
    
    // Pattern: "take me to X" (assume entrance as start)
    const takeMeToPattern = /take me to\s+(.+?)(?:\s*$|\s*[.,!?])/i;
    const takeMeToMatch = query.match(takeMeToPattern);
    
    if (takeMeToMatch) {
      start = 'entrance';
      end = this.resolveLocation(takeMeToMatch[1]);
      return { start, end };
    }
    
    // Pattern: "go to X" or "navigate to X"
    const goToPattern = /(?:go|navigate|walk|get)\s+to\s+(.+?)(?:\s*$|\s*[.,!?])/i;
    const goToMatch = query.match(goToPattern);
    
    if (goToMatch) {
      start = 'entrance';
      end = this.resolveLocation(goToMatch[1]);
      return { start, end };
    }
    
    // Pattern: "how to reach X"
    const reachPattern = /(?:how to|how do i)\s+(?:reach|get to|find)\s+(.+?)(?:\s*$|\s*[.,!?])/i;
    const reachMatch = query.match(reachPattern);
    
    if (reachMatch) {
      start = 'entrance';
      end = this.resolveLocation(reachMatch[1]);
      return { start, end };
    }
    
    // Pattern: "where is X"
    const whereIsPattern = /where\s+is\s+(?:the\s+)?(.+?)(?:\s*$|\s*[.,!?])/i;
    const whereIsMatch = query.match(whereIsPattern);
    
    if (whereIsMatch) {
      end = this.resolveLocation(whereIsMatch[1]);
      return { start: null, end };
    }
    
    // Fallback: scan for any known locations
    const foundLocations = this.findAllLocations(query);
    
    if (foundLocations.length >= 2) {
      return { start: foundLocations[0], end: foundLocations[1] };
    } else if (foundLocations.length === 1) {
      return { start: 'entrance', end: foundLocations[0] };
    }
    
    return { start: null, end: null };
  }
  
  private resolveLocation(text: string): string | null {
    const normalized = text.toLowerCase().trim();
    
    // Use the findNodeIdByAlias function
    const nodeId = findNodeIdByAlias(normalized);
    if (nodeId) return nodeId;
    
    // Direct check against aliases
    for (const [nodeId, aliasArray] of Object.entries(this.aliases)) {
      for (const alias of aliasArray) {
        if (normalized.includes(alias) || alias.includes(normalized)) {
          return nodeId;
        }
      }
    }
    
    // Room number extraction
    const roomMatch = normalized.match(/room\s*(\d{4}|\d-\d{3})/i);
    if (roomMatch) {
      const roomNum = roomMatch[1].replace('-', '');
      return `room_${roomNum}`;
    }
    
    // Check for partial room number
    const partialRoomMatch = normalized.match(/(\d{4})/);
    if (partialRoomMatch) {
      return `room_${partialRoomMatch[1]}`;
    }
    
    return null;
  }
  
  private findAllLocations(query: string): string[] {
    const found: string[] = [];
    const normalized = query.toLowerCase();
    
    // Get all aliases sorted by length (longer first)
    const allAliases: { alias: string; nodeId: string }[] = [];
    for (const [nodeId, aliasArray] of Object.entries(this.aliases)) {
      for (const alias of aliasArray) {
        allAliases.push({ alias, nodeId });
      }
    }
    allAliases.sort((a, b) => b.alias.length - a.alias.length);
    
    for (const { alias, nodeId } of allAliases) {
      if (normalized.includes(alias) && !found.includes(nodeId)) {
        found.push(nodeId);
      }
    }
    
    return found;
  }
  
  private calculateConfidence(locations: { start: string | null; end: string | null }, intent: string): number {
    let confidence = 0;
    
    if (locations.end) confidence += 0.4;
    if (locations.start) confidence += 0.3;
    if (intent !== 'unknown') confidence += 0.3;
    
    return Math.min(confidence, 1);
  }
  
  // Generate suggestions for ambiguous queries
  public generateSuggestions(query: string): string[] {
    const suggestions: string[] = [];
    const normalizedQuery = query.toLowerCase();
    
    for (const [nodeId, aliasArray] of Object.entries(this.aliases)) {
      for (const alias of aliasArray) {
        if (alias.includes(normalizedQuery) || normalizedQuery.includes(alias)) {
          if (!suggestions.includes(nodeId)) {
            suggestions.push(nodeId);
          }
          break;
        }
      }
    }
    
    return suggestions.slice(0, 5);
  }
  
  // Get all available destinations
  public getAvailableDestinations(): { id: string; name: string }[] {
    const destinations: { id: string; name: string }[] = [];
    const seen = new Set<string>();
    
    for (const [nodeId, aliasArray] of Object.entries(this.aliases)) {
      if (!seen.has(nodeId)) {
        seen.add(nodeId);
        // Use the first alias as the display name (usually the most descriptive)
        const displayName = aliasArray[0] || nodeId;
        destinations.push({ id: nodeId, name: this.formatDisplayName(displayName) });
      }
    }
    
    return destinations.sort((a, b) => a.name.localeCompare(b.name));
  }
  
  private formatDisplayName(alias: string): string {
    return alias
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}
