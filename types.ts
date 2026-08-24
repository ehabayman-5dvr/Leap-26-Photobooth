export enum AppScreen {
  ERA_SELECTION = 'ERA_SELECTION',
  CAMERA = 'CAMERA',
  PREVIEW = 'PREVIEW',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
}

export enum CareerId {
  AI = 'ai',
  DATA_SCIENCE = 'data-science',
  CYBERSECURITY = 'cybersecurity',
  DATA_ANALYSIS = 'data-analysis',
  IT = 'it',
  SOFTWARE_DEVELOPMENT = 'software-development',
  ERP = 'erp',
  NETWORK_ADMINISTRATION = 'network-administration',
  BUSINESS_INTELLIGENCE = 'business-intelligence',
}

// Backward compatibility alias for existing codebase
export const EraId = CareerId;
export type EraId = CareerId;

export interface CareerData {
  id: CareerId;
  name: string;
  description: string;
  promptInstructions: string;
}

export type EraData = CareerData;

export interface FaceDetectionResult {
  maleCount: number;
  femaleCount: number;
  childCount?: number;
  totalPeople: number;
}