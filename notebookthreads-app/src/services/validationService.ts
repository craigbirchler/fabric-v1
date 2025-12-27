import type { Edge, ValidationStatus } from '../types/thinkingMap';

export interface ValidationResult {
  edge: Edge;
  validation_status: ValidationStatus;
  validated_by?: string;
  validated_at?: string;
}

export class ValidationService {
  static validateEdge(
    edge: Edge,
    status: 'approved' | 'rejected',
    validatedBy: string = 'user'
  ): Edge {
    return {
      ...edge,
      validation_status: status,
      validated_by: validatedBy,
      validated_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }

  static getPendingEdges(edges: Edge[]): Edge[] {
    return edges.filter(
      (edge) =>
        !edge.validation_status || edge.validation_status === 'pending'
    );
  }

  static getValidatedEdges(edges: Edge[]): Edge[] {
    return edges.filter((edge) => edge.validation_status === 'approved');
  }

  static getRejectedEdges(edges: Edge[]): Edge[] {
    return edges.filter((edge) => edge.validation_status === 'rejected');
  }

  static countPending(edges: Edge[]): number {
    return this.getPendingEdges(edges).length;
  }
}

