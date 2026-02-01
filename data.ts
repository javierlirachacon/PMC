import { Program, Sector, TurnoverRange } from './types';

export const SECTORS: Sector[] = [
  { id: 'tourisme', label: 'Tourisme & Hébergement', iconName: 'Palmtree' },
  { id: 'logistique', label: 'Logistique & Transport', iconName: 'Truck' },
  { id: 'industrie', label: 'Industrie Manufacturière', iconName: 'Factory' },
  { id: 'agro', label: 'Agroalimentaire', iconName: 'Wheat' },
  { id: 'it', label: 'IT & Digital', iconName: 'Cpu' },
  { id: 'artisanat', label: 'Artisanat', iconName: 'Hammer' },
  { id: 'textile', label: 'Textile & Cuir', iconName: 'Shirt' },
  { id: 'green', label: 'Économie Verte', iconName: 'Leaf' },
  { id: 'autre', label: 'Autres Services', iconName: 'Briefcase' },
];

export const TURNOVER_RANGES: TurnoverRange[] = [
  { id: 't1', label: '< 1 MDH', min: 0, max: 1 },
  { id: 't2', label: '1 MDH - 2 MDH', min: 1, max: 2 },
  { id: 't3', label: '2 MDH - 5 MDH', min: 2, max: 5 },
  { id: 't4', label: '5 MDH - 10 MDH', min: 5, max: 10 },
  { id: 't5', label: '10 MDH - 50 MDH', min: 10, max: 50 },
  { id: 't6', label: '50 MDH - 200 MDH', min: 50, max: 200 },
  { id: 't7', label: '> 200 MDH', min: 200, max: 99999 },
];

export const PROGRAMS: Program[] = [
  {
    id: 'GO_SIYAHA_TECH',
    name: 'GO SIYAHA - Assistance Technique',
    agency: 'Maroc PME',
    description: "Accompagnement pour l'amélioration de la compétitivité des entreprises touristiques (Stratégie, Digital, Qualité).",
    tags: ['Tourisme', 'Conseil', 'Subvention 90%']
  },
  {
    id: 'GO_SIYAHA_GREEN',
    name: 'GO SIYAHA - Croissance Verte',
    agency: 'Maroc PME',
    description: "Soutien aux projets de développement durable et d'efficacité énergétique pour le secteur touristique.",
    tags: ['Tourisme', 'Durable', 'Subvention 90%']
  },
  {
    id: 'PME_SUPPLY_LOGISTICS',
    name: 'PME SUPPLY CHAIN - Logistique',
    agency: 'Maroc PME',
    description: "Appui aux PME logistiques pour optimiser la chaine de valeur et la performance opérationnelle.",
    tags: ['Logistique', 'Performance', 'Subvention 80%']
  },
  {
    id: 'PME_SUPPLY_ASSOC',
    name: 'PME SUPPLY CHAIN - Associations',
    agency: 'Maroc PME',
    description: "Appui aux associations professionnelles et fédérations du secteur logistique.",
    tags: ['Associations', 'Fédérations']
  },
  {
    id: 'POWER_EXPORT',
    name: 'POWER EXPORT',
    agency: 'Maroc PME',
    description: "Appui aux primo-exportateurs ou exportateurs confirmés pour conquérir de nouveaux marchés (Diagnostic, Prospection).",
    tags: ['Export', 'Industrie', 'IT']
  },
  {
    id: 'EXPORT_MOROCCO_NOW',
    name: 'EXPORT MOROCCO NOW',
    agency: 'AMDIE',
    description: "Programme d'accompagnement end-to-end pour les exportateurs confirmés (Industrie & Services).",
    tags: ['Export', 'Grandes PME', 'International']
  }
];