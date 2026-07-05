// ============================================================================
// INSTRUCTION AGENT - Generates Human-Readable Navigation Instructions
// ============================================================================

import { NavigationGraph, NavigationNode } from '../data/navigationGraph';

export interface NavigationStep {
  stepNumber: number;
  instruction: string;
  fromNode: string;
  toNode: string;
  distance: number; // in meters
  direction: string;
  landmark?: string;
  action: 'start' | 'walk' | 'turn' | 'enter' | 'arrive';
}

export interface NavigationInstructions {
  steps: NavigationStep[];
  totalDistance: number; // in meters
  estimatedTime: string;
  summary: string;
  voiceNarrative: string;
}

// Walking speed constants
const WALKING_SPEED_MPS = 1.2; // Average walking speed: 1.2 meters per second (~4.3 km/h)

export class InstructionAgent {
  private graph: NavigationGraph;
  
  constructor(graph: NavigationGraph) {
    this.graph = graph;
  }
  
  // Generate complete navigation instructions from a path
  public generateInstructions(path: string[]): NavigationInstructions {
    if (path.length === 0) {
      return this.emptyInstructions();
    }
    
    if (path.length === 1) {
      const node = this.graph.nodes.get(path[0]);
      return {
        steps: [],
        totalDistance: 0,
        estimatedTime: '0 seconds',
        summary: `You are already at ${node?.name || path[0]}`,
        voiceNarrative: `You are already at your destination: ${node?.name || path[0]}`
      };
    }
    
    // Calculate total distance first
    let totalDistance = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const fromId = path[i];
      const toId = path[i + 1];
      const neighbors = this.graph.getNeighbors(fromId);
      const edge = neighbors.find(n => n.nodeId === toId);
      totalDistance += edge?.distance || 0;
    }
    
    // Generate consolidated steps
    const steps = this.generateConsolidatedSteps(path);
    
    const estimatedTime = this.calculateTime(totalDistance);
    const summary = this.generateSummary(path, totalDistance);
    const voiceNarrative = this.generateVoiceNarrative(steps, path, totalDistance);
    
    return {
      steps,
      totalDistance: Math.round(totalDistance),
      estimatedTime,
      summary,
      voiceNarrative
    };
  }
  
  private generateConsolidatedSteps(path: string[]): NavigationStep[] {
    const steps: NavigationStep[] = [];
    let stepNumber = 1;
    let currentDirection = '';
    let accumulatedDistance = 0;
    let segmentStart = path[0];
    
    const startNode = this.graph.nodes.get(path[0]);
    const endNode = this.graph.nodes.get(path[path.length - 1]);
    
    // Step 1: Starting point
    steps.push({
      stepNumber: stepNumber++,
      instruction: this.getStartInstruction(startNode!, path),
      fromNode: path[0],
      toNode: path.length > 1 ? path[1] : path[0],
      distance: 0,
      direction: 'start',
      action: 'start'
    });
    
    // Process path segments
    for (let i = 0; i < path.length - 1; i++) {
      const fromId = path[i];
      const toId = path[i + 1];
      const fromNode = this.graph.nodes.get(fromId);
      const toNode = this.graph.nodes.get(toId);
      
      if (!fromNode || !toNode) continue;
      
      const neighbors = this.graph.getNeighbors(fromId);
      const edge = neighbors.find(n => n.nodeId === toId);
      const distance = edge?.distance || 0;
      
      const direction = this.getCardinalDirection(fromNode, toNode);
      
      // Check if direction changes significantly
      if (currentDirection && currentDirection !== direction && accumulatedDistance > 0) {
        // Add a walking step for the accumulated distance
        steps.push({
          stepNumber: stepNumber++,
          instruction: this.getWalkInstruction(accumulatedDistance, currentDirection, this.graph.nodes.get(segmentStart)!),
          fromNode: segmentStart,
          toNode: fromId,
          distance: Math.round(accumulatedDistance),
          direction: currentDirection,
          action: 'walk'
        });
        
        // Add turn instruction
        const turnDirection = this.getTurnDirection(currentDirection, direction);
        steps.push({
          stepNumber: stepNumber++,
          instruction: `Turn ${turnDirection} at the ${this.getLocationDescription(fromNode)}`,
          fromNode: fromId,
          toNode: toId,
          distance: 0,
          direction: turnDirection,
          action: 'turn'
        });
        
        accumulatedDistance = distance;
        segmentStart = fromId;
      } else {
        accumulatedDistance += distance;
      }
      
      currentDirection = direction;
      
      // Check if we're at the destination
      if (i === path.length - 2) {
        // Add final walking segment if needed
        if (accumulatedDistance > 0) {
          const instruction = toNode.type === 'room' || toNode.type === 'landmark' 
            ? `Walk ${Math.round(accumulatedDistance)} meters ${this.getDirectionWord(currentDirection)}`
            : this.getWalkInstruction(accumulatedDistance, currentDirection, this.graph.nodes.get(segmentStart)!);
          
          steps.push({
            stepNumber: stepNumber++,
            instruction: instruction,
            fromNode: segmentStart,
            toNode: toId,
            distance: Math.round(accumulatedDistance),
            direction: currentDirection,
            action: 'walk'
          });
        }
        
        // Add arrival instruction
        steps.push({
          stepNumber: stepNumber++,
          instruction: this.getArrivalInstruction(endNode!),
          fromNode: path[path.length - 2],
          toNode: path[path.length - 1],
          distance: 0,
          direction: 'arrive',
          action: 'arrive'
        });
      }
    }
    
    return steps;
  }
  
  private getStartInstruction(startNode: NavigationNode, path: string[]): string {
    const nextNode = path.length > 1 ? this.graph.nodes.get(path[1]) : null;
    
    if (startNode.type === 'entrance') {
      if (nextNode) {
        const dir = this.getCardinalDirection(startNode, nextNode);
        return `Start at the Main Entrance. Enter the building and proceed ${this.getDirectionWord(dir)}`;
      }
      return 'Start at the Main Entrance. Enter the building';
    }
    
    if (startNode.type === 'room') {
      return `Start from ${startNode.name}. Exit the room into the corridor`;
    }
    
    if (startNode.type === 'landmark') {
      return `Start from ${startNode.name}. Head towards the main corridor`;
    }
    
    return `Start from ${startNode.name}`;
  }
  
  private getWalkInstruction(distance: number, direction: string, fromNode: NavigationNode): string {
    const dirWord = this.getDirectionWord(direction);
    const corridorName = this.getCorridorName(fromNode);
    
    if (corridorName) {
      return `Walk ${Math.round(distance)} meters ${dirWord} along the ${corridorName}`;
    }
    
    return `Walk ${Math.round(distance)} meters ${dirWord}`;
  }
  
  private getArrivalInstruction(endNode: NavigationNode): string {
    if (endNode.type === 'room') {
      return `You have arrived at ${endNode.name}. It will be on your side of the corridor`;
    }
    
    if (endNode.type === 'landmark') {
      if (endNode.id === 'library') {
        return 'You have arrived at the MRUH Central Library. Enter through the main library door';
      }
      if (endNode.id === 'auditorium') {
        return 'You have arrived at the Auditorium. The entrance is ahead';
      }
      if (endNode.id === 'admin_office') {
        return 'You have arrived at the Admin Office';
      }
      return `You have arrived at ${endNode.name}`;
    }
    
    return `You have arrived at ${endNode.name}`;
  }
  
  private getCardinalDirection(from: NavigationNode, to: NavigationNode): string {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    
    // Determine primary direction based on larger delta
    if (Math.abs(dx) > Math.abs(dy)) {
      return dx > 0 ? 'east' : 'west';
    } else {
      // In SVG, y increases downward, so positive dy means south
      return dy > 0 ? 'south' : 'north';
    }
  }
  
  private getDirectionWord(direction: string): string {
    switch (direction) {
      case 'north': return 'straight ahead (towards the back of the building)';
      case 'south': return 'towards the entrance';
      case 'east': return 'to your right';
      case 'west': return 'to your left';
      default: return 'forward';
    }
  }
  
  private getTurnDirection(fromDir: string, toDir: string): string {
    const directions = ['north', 'east', 'south', 'west'];
    const fromIdx = directions.indexOf(fromDir);
    const toIdx = directions.indexOf(toDir);
    
    if (fromIdx === -1 || toIdx === -1) return 'around';
    
    const diff = (toIdx - fromIdx + 4) % 4;
    
    if (diff === 1) return 'right';
    if (diff === 3) return 'left';
    if (diff === 2) return 'around';
    return 'slightly';
  }
  
  private getCorridorName(node: NavigationNode): string | null {
    const id = node.id;
    
    if (id.includes('corridor_n') || id === 'corridor_nw' || id === 'corridor_ne') {
      return 'North Corridor';
    }
    if (id.includes('corridor_s') || id === 'corridor_sw' || id === 'corridor_se') {
      return 'Main Corridor';
    }
    if (id.includes('corridor_w')) {
      return 'West Corridor (left wing)';
    }
    if (id.includes('corridor_e')) {
      return 'East Corridor (right wing)';
    }
    
    return null;
  }
  
  private getLocationDescription(node: NavigationNode): string {
    if (node.type === 'junction') {
      if (node.id === 'corridor_nw') return 'North-West corner (near Room 2-011)';
      if (node.id === 'corridor_ne') return 'North-East corner (near Room 2-008)';
      if (node.id === 'corridor_sw') return 'South-West corner (near Admin Office)';
      if (node.id === 'corridor_se') return 'South-East corner (near Auditorium)';
    }
    
    const corridorName = this.getCorridorName(node);
    if (corridorName) return corridorName;
    
    return node.name;
  }
  
  private emptyInstructions(): NavigationInstructions {
    return {
      steps: [],
      totalDistance: 0,
      estimatedTime: '0 seconds',
      summary: 'No path available',
      voiceNarrative: 'Unable to generate directions.'
    };
  }
  
  private calculateTime(distanceInMeters: number): string {
    // Time = Distance / Speed
    const totalSeconds = Math.ceil(distanceInMeters / WALKING_SPEED_MPS);
    
    if (totalSeconds < 60) {
      return `${totalSeconds} seconds`;
    }
    
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    if (seconds === 0) {
      return `${minutes} minute${minutes > 1 ? 's' : ''}`;
    }
    
    return `${minutes} min ${seconds} sec`;
  }
  
  private generateSummary(path: string[], totalDistance: number): string {
    if (path.length < 2) return 'No navigation required';
    
    const start = this.graph.nodes.get(path[0]);
    const end = this.graph.nodes.get(path[path.length - 1]);
    const time = this.calculateTime(totalDistance);
    
    return `Route from ${start?.name || path[0]} to ${end?.name || path[path.length - 1]}: ${Math.round(totalDistance)} meters, approximately ${time}`;
  }
  
  private generateVoiceNarrative(steps: NavigationStep[], path: string[], totalDistance: number): string {
    if (steps.length === 0 || path.length < 2) {
      return 'No navigation instructions available.';
    }
    
    const start = this.graph.nodes.get(path[0]);
    const end = this.graph.nodes.get(path[path.length - 1]);
    const time = this.calculateTime(totalDistance);
    
    let narrative = `Directions from ${start?.name || 'your location'} to ${end?.name || 'destination'}.\n`;
    narrative += `Total distance: ${Math.round(totalDistance)} meters. Estimated walking time: ${time}.\n\n`;
    
    // Describe the route
    const corridorsUsed = this.analyzePathCorridors(path);
    if (corridorsUsed.length > 0) {
      narrative += `This route takes you through: ${corridorsUsed.join(' → ')}.\n\n`;
    }
    
    // Add each step
    steps.forEach((step) => {
      narrative += `${step.stepNumber}. ${step.instruction}`;
      if (step.distance > 0) {
        narrative += ` (${step.distance}m)`;
      }
      narrative += '\n';
    });
    
    return narrative;
  }
  
  private analyzePathCorridors(path: string[]): string[] {
    const corridors: string[] = [];
    const seen = new Set<string>();
    
    for (const nodeId of path) {
      let corridor = '';
      
      if (nodeId.includes('corridor_s') || nodeId === 'entrance') {
        corridor = 'Main Corridor (South)';
      } else if (nodeId.includes('corridor_w') || nodeId === 'corridor_sw' || nodeId === 'corridor_nw') {
        corridor = 'West Corridor';
      } else if (nodeId.includes('corridor_e') || nodeId === 'corridor_se' || nodeId === 'corridor_ne') {
        corridor = 'East Corridor';
      } else if (nodeId.includes('corridor_n')) {
        corridor = 'North Corridor';
      }
      
      if (corridor && !seen.has(corridor)) {
        seen.add(corridor);
        corridors.push(corridor);
      }
    }
    
    return corridors;
  }
}
