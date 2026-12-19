export type UserRole = 
  | 'super_admin' 
  | 'government_officer' 
  | 'district_officer' 
  | 'project_manager' 
  | 'landowner' 
  | 'field_surveyor';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  district?: string;
  phone?: string;
  avatar?: string;
}

export type ParcelStatus = 
  | 'Registered'
  | 'Under Survey'
  | 'Document Verification'
  | 'District Approved'
  | 'Gov Approved'
  | 'Compensation Calculated'
  | 'Disbursed'
  | 'Rehabilitated'
  | 'Disputed';

export interface LandParcel {
  id: string;
  surveyNumber: string;
  district: string;
  state: string;
  areaAcres: number;
  landType: 'Agricultural' | 'Commercial' | 'Residential' | 'Industrial' | 'Forest/Barren';
  ownerName: string;
  ownerAadhaarMasked: string;
  ownerPhone: string;
  status: ParcelStatus;
  marketValueINR: number;
  calculatedCompensationINR: number;
  coordinates: [number, number]; // [lat, lng]
  polygonCoordinates: [number, number][]; // GeoJSON-like boundary ring
  projectId: string;
  projectName: string;
  riskScore: number; // 0-100 calculated by AI
  riskFactors: string[];
  documents: {
    name: string;
    type: string;
    url: string;
    status: 'Verified' | 'Pending Review' | 'Rejected';
    uploadedAt: string;
  }[];
  surveyReport?: {
    surveyorName: string;
    surveyDate: string;
    soilType: string;
    structuresCount: number;
    treesCount: number;
    remarks: string;
    photos: string[];
  };
  compensationDetails?: {
    baseMarketValue: number;
    solatium30: number;
    multiplierFactor: number;
    utilityValue: number;
    totalAmount: number;
    disbursementStatus: 'Pending' | 'Processing' | 'Paid';
    bankAccountMasked: string;
    transactionId?: string;
    disbursedDate?: string;
  };
  rehabilitationPackage?: {
    housingAllotted: boolean;
    housingLocation?: string;
    employmentAssistance: boolean;
    skillTrainingOpted: boolean;
    oneTimeAllowance: number;
    status: 'Pending' | 'Allocated' | 'Settled';
  };
}

export interface InfrastructureProject {
  id: string;
  code: string;
  name: string;
  category: 'Highway / Expressway' | 'Railway Corridor' | 'Industrial Park' | 'Airport Expansion' | 'Water/Hydro' | 'Power Transmission';
  state: string;
  districts: string[];
  totalAcresRequired: number;
  acquiredAcres: number;
  budgetINR: number;
  spentINR: number;
  startDate: string;
  targetCompletionDate: string;
  status: 'Planning' | 'Surveying' | 'Acquisition In Progress' | 'Compensation Phase' | 'Completed' | 'Delayed';
  projectManager: string;
  aiDelayRisk: 'Low' | 'Medium' | 'High' | 'Critical';
  aiPredictedDelayDays: number;
}

export interface Grievance {
  id: string;
  parcelId: string;
  surveyNumber: string;
  landownerName: string;
  category: 'Compensation Dispute' | 'Boundary Clarification' | 'Delay in Disbursement' | 'R&R Grievance' | 'Other';
  description: string;
  status: 'Open' | 'Under Review' | 'Resolved' | 'Rejected';
  submittedAt: string;
  resolutionNotes?: string;
  aiSuggestedResponse?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  role: UserRole;
  action: string;
  targetType: 'Parcel' | 'Project' | 'Grievance' | 'User' | 'Compensation';
  targetId: string;
  details: string;
}
