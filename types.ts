export type ProgramId = 
| 'GO_SIYAHA_TECH' 
| 'GO_SIYAHA_GREEN' 
| 'PME_SUPPLY_LOGISTICS' 
| 'PME_SUPPLY_ASSOC' 
| 'POWER_EXPORT' 
| 'EXPORT_MOROCCO_NOW';

export interface Program {
  id: ProgramId;
  name: string;
  agency: string; // e.g., "Maroc PME", "AMDIE"
  description: string;
  tags: string[];
}

export interface Sector {
  id: string;
  label: string;
  iconName: string;
}

export type EntityType = 'Entreprise' | 'Cooperative' | 'Association';

export interface FormData {
  entityType: EntityType | null;
  isCgemMember: boolean | null; // New field for Associations
  age: 'less_than_2' | 'more_than_2' | null;
  turnover: string | null; // ID of the turnover range
  sector: string | null;
  isExporter: boolean | null;
  hasCertification: boolean | null;
}

export interface TurnoverRange {
  id: string;
  label: string;
  min: number; // in MDH
  max: number; // in MDH
}

export interface ContactInfo {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  headquarters: string;
}