export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface ClinicalFocusArea {
  id: string;
  name: string;
  description: string;
  details: string[];
  whyDifferent: string[];
  whatGetsDenied: string[];
  howWeSolveIt: string;
  ctaMetric: string;
}

export interface AuditRequest {
  fullName: string;
  practiceName: string;
  specialty: string;
  email: string;
  phoneNumber: string;
  insuranceCollectionAmount?: string;
  bestTimeToCall?: string;
  timestamp: any;
}
