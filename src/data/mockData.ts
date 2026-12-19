import { InfrastructureProject, LandParcel, Grievance, AuditLog, UserProfile } from '../types';

export const MOCK_USERS: UserProfile[] = [
  {
    uid: 'user_sup_1',
    name: 'Dr. Rajesh Sharma',
    email: 'superadmin@shore.gov.in',
    role: 'super_admin',
    department: 'Ministry of Rural Development & Land Resources',
    district: 'National Capital Region',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  },
  {
    uid: 'user_gov_1',
    name: 'Ananya Deshmukh, IAS',
    email: 'gov.officer@shore.gov.in',
    role: 'government_officer',
    department: 'Central Land Acquisition Authority',
    district: 'New Delhi',
    phone: '+91 98765 43211',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
  },
  {
    uid: 'user_dist_1',
    name: 'Vikramaditya Rao',
    email: 'district.officer@shore.gov.in',
    role: 'district_officer',
    department: 'District Collectorate Office',
    district: 'Pune District',
    phone: '+91 98765 43212',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  },
  {
    uid: 'user_pm_1',
    name: 'Siddharth Iyer',
    email: 'project.manager@shore.gov.in',
    role: 'project_manager',
    department: 'National Infrastructure Corporation',
    district: 'Mumbai & Thane',
    phone: '+91 98765 43213',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
  },
  {
    uid: 'user_land_1',
    name: 'Rameshwar Patil',
    email: 'landowner@gmail.com',
    role: 'landowner',
    department: 'Private Landholder',
    district: 'Pune District',
    phone: '+91 94223 11223',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'
  },
  {
    uid: 'user_surv_1',
    name: 'Kiran Kulkarni',
    email: 'surveyor@shore.gov.in',
    role: 'field_surveyor',
    department: 'GIS & Cartography Bureau',
    district: 'Pune District',
    phone: '+91 97654 32109',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150'
  }
];

export const MOCK_PROJECTS: InfrastructureProject[] = [
  {
    id: 'proj_1',
    code: 'NH-EXPR-08',
    name: 'Delhi-Mumbai Expressway Corridor (Package 14)',
    category: 'Highway / Expressway',
    state: 'Maharashtra',
    districts: ['Pune', 'Thane', 'Raigad'],
    totalAcresRequired: 1250,
    acquiredAcres: 890,
    budgetINR: 14500000000, // 1450 Cr
    spentINR: 10200000000,
    startDate: '2024-01-15',
    targetCompletionDate: '2026-12-30',
    status: 'Acquisition In Progress',
    projectManager: 'Siddharth Iyer',
    aiDelayRisk: 'Medium',
    aiPredictedDelayDays: 45
  },
  {
    id: 'proj_2',
    code: 'HSR-MUM-AHM',
    name: 'Mumbai-Ahmedabad High-Speed Rail (Bullet Train)',
    category: 'Railway Corridor',
    state: 'Maharashtra',
    districts: ['Mumbai Suburban', 'Palghar', 'Thane'],
    totalAcresRequired: 820,
    acquiredAcres: 780,
    budgetINR: 28000000000, // 2800 Cr
    spentINR: 26500000000,
    startDate: '2023-06-10',
    targetCompletionDate: '2026-08-15',
    status: 'Compensation Phase',
    projectManager: 'Siddharth Iyer',
    aiDelayRisk: 'Low',
    aiPredictedDelayDays: 12
  },
  {
    id: 'proj_3',
    code: 'IND-PARK-03',
    name: 'Pune-Aurangabad Industrial Smart Corridor',
    category: 'Industrial Park',
    state: 'Maharashtra',
    districts: ['Pune', 'Ahmednagar', 'Aurangabad'],
    totalAcresRequired: 3400,
    acquiredAcres: 1450,
    budgetINR: 19000000000, // 1900 Cr
    spentINR: 7500000000,
    startDate: '2024-05-01',
    targetCompletionDate: '2027-11-30',
    status: 'Acquisition In Progress',
    projectManager: 'Siddharth Iyer',
    aiDelayRisk: 'High',
    aiPredictedDelayDays: 110
  },
  {
    id: 'proj_4',
    code: 'AIR-JEW-02',
    name: 'Navi Mumbai International Airport Expansion',
    category: 'Airport Expansion',
    state: 'Maharashtra',
    districts: ['Raigad', 'Thane'],
    totalAcresRequired: 1800,
    acquiredAcres: 1710,
    budgetINR: 22000000000, // 2200 Cr
    spentINR: 21000000000,
    startDate: '2022-11-20',
    targetCompletionDate: '2026-06-30',
    status: 'Compensation Phase',
    projectManager: 'Siddharth Iyer',
    aiDelayRisk: 'Low',
    aiPredictedDelayDays: 15
  }
];

export const MOCK_PARCELS: LandParcel[] = [
  {
    id: 'par_101',
    surveyNumber: 'Gut No. 142/B',
    district: 'Pune',
    state: 'Maharashtra',
    areaAcres: 5.4,
    landType: 'Agricultural',
    ownerName: 'Rameshwar Patil',
    ownerAadhaarMasked: 'XXXX-XXXX-8921',
    ownerPhone: '+91 94223 11223',
    status: 'District Approved',
    marketValueINR: 12500000, // 1.25 Cr
    calculatedCompensationINR: 28500000, // with 30% solatium & multiplier
    coordinates: [18.5204, 73.8567],
    polygonCoordinates: [
      [18.5220, 73.8550],
      [18.5240, 73.8580],
      [18.5210, 73.8600],
      [18.5190, 73.8570],
      [18.5220, 73.8550]
    ],
    projectId: 'proj_1',
    projectName: 'Delhi-Mumbai Expressway Corridor (Package 14)',
    riskScore: 28,
    riskFactors: ['Clear title', 'Minor irrigation well present'],
    documents: [
      { name: '7/12 Extract (Satbara Utara)', type: 'PDF', url: '#', status: 'Verified', uploadedAt: '2026-02-10' },
      { name: 'Property Tax Receipt 2025', type: 'PDF', url: '#', status: 'Verified', uploadedAt: '2026-02-11' },
      { name: 'Aadhaar Card Copy', type: 'PDF', url: '#', status: 'Verified', uploadedAt: '2026-02-10' }
    ],
    surveyReport: {
      surveyorName: 'Kiran Kulkarni',
      surveyDate: '2026-02-15',
      soilType: 'Black Cotton Soil',
      structuresCount: 1,
      treesCount: 42,
      remarks: 'Productive sugarcane land with one farm shed and borewell.',
      photos: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600',
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600'
      ]
    },
    compensationDetails: {
      baseMarketValue: 12500000,
      solatium30: 3750000,
      multiplierFactor: 2.0, // Rural factor 2x
      utilityValue: 1000000,
      totalAmount: 28500000,
      disbursementStatus: 'Pending',
      bankAccountMasked: 'HDFC Bank XXXX4421'
    },
    rehabilitationPackage: {
      housingAllotted: true,
      housingLocation: 'PMRDA Resettlement Colony Sector 4, Pune',
      employmentAssistance: true,
      skillTrainingOpted: true,
      oneTimeAllowance: 500000,
      status: 'Allocated'
    }
  },
  {
    id: 'par_102',
    surveyNumber: 'Gut No. 188/1',
    district: 'Pune',
    state: 'Maharashtra',
    areaAcres: 8.2,
    landType: 'Agricultural',
    ownerName: 'Sunita Tukaram Shinde',
    ownerAadhaarMasked: 'XXXX-XXXX-4109',
    ownerPhone: '+91 98221 78900',
    status: 'Gov Approved',
    marketValueINR: 21000000,
    calculatedCompensationINR: 48300000,
    coordinates: [18.5350, 73.8900],
    polygonCoordinates: [
      [18.5360, 73.8880],
      [18.5380, 73.8920],
      [18.5340, 73.8940],
      [18.5320, 73.8890],
      [18.5360, 73.8880]
    ],
    projectId: 'proj_1',
    projectName: 'Delhi-Mumbai Expressway Corridor (Package 14)',
    riskScore: 14,
    riskFactors: ['Clear title verified', 'Single owner'],
    documents: [
      { name: '7/12 Extract', type: 'PDF', url: '#', status: 'Verified', uploadedAt: '2026-01-12' },
      { name: 'Inheritance Deed', type: 'PDF', url: '#', status: 'Verified', uploadedAt: '2026-01-14' }
    ],
    surveyReport: {
      surveyorName: 'Kiran Kulkarni',
      surveyDate: '2026-01-20',
      soilType: 'Loamy Soil',
      structuresCount: 0,
      treesCount: 15,
      remarks: 'Fallow agricultural land, no encroachment.',
      photos: ['https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600']
    },
    compensationDetails: {
      baseMarketValue: 21000000,
      solatium30: 6300000,
      multiplierFactor: 2.0,
      utilityValue: 200000,
      totalAmount: 48300000,
      disbursementStatus: 'Processing',
      bankAccountMasked: 'SBI XXXX9912'
    },
    rehabilitationPackage: {
      housingAllotted: false,
      employmentAssistance: false,
      skillTrainingOpted: false,
      oneTimeAllowance: 500000,
      status: 'Pending'
    }
  },
  {
    id: 'par_103',
    surveyNumber: 'Survey No. 45/2',
    district: 'Thane',
    state: 'Maharashtra',
    areaAcres: 2.1,
    landType: 'Commercial',
    ownerName: 'Mohammed Zuber Shaikh',
    ownerAadhaarMasked: 'XXXX-XXXX-3342',
    ownerPhone: '+91 99201 44556',
    status: 'Disputed',
    marketValueINR: 45000000,
    calculatedCompensationINR: 105000000,
    coordinates: [19.2183, 72.9781],
    polygonCoordinates: [
      [19.2190, 72.9770],
      [19.2200, 72.9795],
      [19.2170, 72.9800],
      [19.2165, 72.9775],
      [19.2190, 72.9770]
    ],
    projectId: 'proj_2',
    projectName: 'Mumbai-Ahmedabad High-Speed Rail (Bullet Train)',
    riskScore: 82,
    riskFactors: ['Co-sharer title dispute pending in High Court', 'Commercial godown structure valuation contested'],
    documents: [
      { name: 'Court Injunction Notice', type: 'PDF', url: '#', status: 'Pending Review', uploadedAt: '2026-02-01' },
      { name: 'Sale Deed 2018', type: 'PDF', url: '#', status: 'Verified', uploadedAt: '2026-01-05' }
    ],
    surveyReport: {
      surveyorName: 'Kiran Kulkarni',
      surveyDate: '2026-01-28',
      soilType: 'Rocky Terrain',
      structuresCount: 2,
      treesCount: 4,
      remarks: 'Commercial warehouse setup operating on parcel. Family legal dispute active.',
      photos: ['https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600']
    },
    compensationDetails: {
      baseMarketValue: 45000000,
      solatium30: 13500000,
      multiplierFactor: 1.5,
      utilityValue: 15000000,
      totalAmount: 105000000,
      disbursementStatus: 'Pending',
      bankAccountMasked: 'ICICI Bank XXXX1102'
    },
    rehabilitationPackage: {
      housingAllotted: false,
      employmentAssistance: true,
      skillTrainingOpted: false,
      oneTimeAllowance: 750000,
      status: 'Pending'
    }
  },
  {
    id: 'par_104',
    surveyNumber: 'Gut No. 92',
    district: 'Raigad',
    state: 'Maharashtra',
    areaAcres: 12.5,
    landType: 'Agricultural',
    ownerName: 'Dattatray K. Deshmukh',
    ownerAadhaarMasked: 'XXXX-XXXX-5520',
    ownerPhone: '+91 98501 22334',
    status: 'Disbursed',
    marketValueINR: 32000000,
    calculatedCompensationINR: 74000000,
    coordinates: [18.8500, 73.1200],
    polygonCoordinates: [
      [18.8520, 73.1180],
      [18.8550, 73.1220],
      [18.8500, 73.1250],
      [18.8470, 73.1200],
      [18.8520, 73.1180]
    ],
    projectId: 'proj_4',
    projectName: 'Navi Mumbai International Airport Expansion',
    riskScore: 10,
    riskFactors: ['Fully cleared and settled'],
    documents: [
      { name: '7/12 Extract', type: 'PDF', url: '#', status: 'Verified', uploadedAt: '2025-11-10' },
      { name: 'Bank Transfer Receipt', type: 'PDF', url: '#', status: 'Verified', uploadedAt: '2026-01-15' }
    ],
    surveyReport: {
      surveyorName: 'Kiran Kulkarni',
      surveyDate: '2025-11-18',
      soilType: 'Alluvial',
      structuresCount: 1,
      treesCount: 120,
      remarks: 'Mango orchard fully compensated and handed over.',
      photos: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600']
    },
    compensationDetails: {
      baseMarketValue: 32000000,
      solatium30: 9600000,
      multiplierFactor: 2.0,
      utilityValue: 2800000,
      totalAmount: 74000000,
      disbursementStatus: 'Paid',
      bankAccountMasked: 'SBI XXXX8834',
      transactionId: 'UTIBK260115008921',
      disbursedDate: '2026-01-15'
    },
    rehabilitationPackage: {
      housingAllotted: true,
      housingLocation: 'CIDCO Resettlement Zone, Panvel',
      employmentAssistance: true,
      skillTrainingOpted: true,
      oneTimeAllowance: 600000,
      status: 'Settled'
    }
  },
  {
    id: 'par_105',
    surveyNumber: 'Gut No. 310/4',
    district: 'Ahmednagar',
    state: 'Maharashtra',
    areaAcres: 15.0,
    landType: 'Agricultural',
    ownerName: 'Anita V. Korde',
    ownerAadhaarMasked: 'XXXX-XXXX-9918',
    ownerPhone: '+91 97632 44112',
    status: 'Under Survey',
    marketValueINR: 18000000,
    calculatedCompensationINR: 42000000,
    coordinates: [19.0952, 74.7496],
    polygonCoordinates: [
      [19.0970, 74.7470],
      [19.1000, 74.7520],
      [19.0940, 74.7540],
      [19.0920, 74.7480],
      [19.0970, 74.7470]
    ],
    projectId: 'proj_3',
    projectName: 'Pune-Aurangabad Industrial Smart Corridor',
    riskScore: 45,
    riskFactors: ['Pending drone orthomosaic survey', 'Remote access road needed'],
    documents: [
      { name: '7/12 Extract', type: 'PDF', url: '#', status: 'Pending Review', uploadedAt: '2026-02-18' }
    ],
    surveyReport: {
      surveyorName: 'Kiran Kulkarni',
      surveyDate: '2026-02-19',
      soilType: 'Medium Black Soil',
      structuresCount: 0,
      treesCount: 30,
      remarks: 'Drone flight completed. Awaiting final boundary verification.',
      photos: ['https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600']
    },
    compensationDetails: {
      baseMarketValue: 18000000,
      solatium30: 5400000,
      multiplierFactor: 2.0,
      utilityValue: 600000,
      totalAmount: 42000000,
      disbursementStatus: 'Pending',
      bankAccountMasked: 'BOI XXXX3391'
    },
    rehabilitationPackage: {
      housingAllotted: false,
      employmentAssistance: true,
      skillTrainingOpted: true,
      oneTimeAllowance: 500000,
      status: 'Pending'
    }
  }
];

export const MOCK_GRIEVANCES: Grievance[] = [
  {
    id: 'grv_1',
    parcelId: 'par_103',
    surveyNumber: 'Survey No. 45/2',
    landownerName: 'Mohammed Zuber Shaikh',
    category: 'Compensation Dispute',
    description: 'The market valuation calculated does not account for the newly built commercial warehouse and cold storage infrastructure on the property.',
    status: 'Open',
    submittedAt: '2026-02-16',
    aiSuggestedResponse: 'Recommend district officer conduct a re-valuation joint inspection with the PWD structural engineer within 7 days under Section 26 of the Land Acquisition Act.'
  },
  {
    id: 'grv_2',
    parcelId: 'par_101',
    surveyNumber: 'Gut No. 142/B',
    landownerName: 'Rameshwar Patil',
    category: 'Boundary Clarification',
    description: 'The GPS boundary marker overlaps slightly with the adjacent village common land.',
    status: 'Under Review',
    submittedAt: '2026-02-14',
    resolutionNotes: 'Surveyor assigned to re-verify DGPS coordinates with revenue map.',
    aiSuggestedResponse: 'Verify DGPS survey data against 1998 city survey raster maps. Minor 2-meter adjustment expected.'
  }
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'aud_1',
    timestamp: '2026-02-19 14:32:10',
    userId: 'user_dist_1',
    userName: 'Vikramaditya Rao',
    role: 'district_officer',
    action: 'Approved Land Parcel Verification',
    targetType: 'Parcel',
    targetId: 'par_101',
    details: 'Verified 7/12 extract and forwarded to Government Officer for final acquisition approval.'
  },
  {
    id: 'aud_2',
    timestamp: '2026-02-18 11:15:40',
    userId: 'user_surv_1',
    userName: 'Kiran Kulkarni',
    role: 'field_surveyor',
    action: 'Uploaded Survey Inspection Report',
    targetType: 'Parcel',
    targetId: 'par_105',
    details: 'Completed drone orthomosaic survey and recorded soil type and tree count.'
  },
  {
    id: 'aud_3',
    timestamp: '2026-02-17 09:00:22',
    userId: 'user_sup_1',
    userName: 'Dr. Rajesh Sharma',
    role: 'super_admin',
    action: 'Created New Infrastructure Project',
    targetType: 'Project',
    targetId: 'proj_3',
    details: 'Approved Pune-Aurangabad Industrial Smart Corridor with budget of ₹1,900 Crores.'
  }
];
