import { FormData, ProgramId } from './types';
import { TURNOVER_RANGES } from './data';

// Helper to get turnover range value
const getTurnoverValues = (id: string | null) => {
  if (!id) return { min: 0, max: 0 };
  const range = TURNOVER_RANGES.find(r => r.id === id);
  return range ? { min: range.min, max: range.max } : { min: 0, max: 0 };
};

export const calculateEligibility = (data: FormData): ProgramId[] => {
  const eligible: ProgramId[] = [];
  const { sector, entityType, isExporter, age, turnover, isCgemMember } = data;

  // 1. Basic Validation: Need Entity and Sector to start logic
  if (!entityType || !sector) return [];

  // 2. Association & CGEM Logic
  if (entityType === 'Association') {
    if (isCgemMember !== true) {
      return []; // Not eligible if not CGEM member or not answered yes yet
    }
  }

  const turnoverVal = getTurnoverValues(turnover);
  const isLessThan2Years = age === 'less_than_2';

  // --- TOURISME (GO SIYAHA) ---
  if (sector === 'tourisme') {
    if (entityType === 'Entreprise') {
      // Rule: CA > 1 MDH and < 200 MDH
      // t1 (<1) is excluded. t7 (>200) is excluded.
      // Valid ranges start from t2 (1-2) up to t6 (50-200).
      if (turnoverVal.min >= 1 && turnoverVal.max <= 200) {
        eligible.push('GO_SIYAHA_TECH');
        // Green Growth only if > 2 years
        if (!isLessThan2Years) {
          eligible.push('GO_SIYAHA_GREEN');
        }
      }
    }
    // Cooperatives are NOT eligible for Go Siyaha based on implicit rules
    return eligible;
  }

  // --- Strict Rule for < 2 Years (Non-Tourism) ---
  if (isLessThan2Years) {
    return [];
  }

  // --- LOGISTIQUE & TRANSPORT (PME SUPPLY CHAIN) ---
  if (sector === 'logistique') {
    if (entityType === 'Entreprise') {
      // Rule: CA > 10 MDH and < 200 MDH
      // Valid ranges start from t5 (10-50) up to t6 (50-200).
      if (turnoverVal.min >= 10 && turnoverVal.max <= 200) {
        eligible.push('PME_SUPPLY_LOGISTICS');
      }
    }
    else if (entityType === 'Association') {
      eligible.push('PME_SUPPLY_ASSOC');
    }
    return eligible;
  }

  // --- AUTRES SECTEURS & EXPORT LOGIC ---
  
  // Common Export Eligibility Check based on Sector & Turnover
  // Artisanat: CA > 1 MDH
  // Others: CA > 2 MDH
  let isExportTurnoverEligible = false;

  if (turnover) {
    if (sector === 'artisanat') {
      if (turnoverVal.min >= 1) isExportTurnoverEligible = true;
    } else {
      if (turnoverVal.min >= 2) isExportTurnoverEligible = true;
    }
  }

  // Cooperative specific logic
  if (entityType === 'Cooperative') {
    if (isExporter === true && isExportTurnoverEligible) {
       eligible.push('EXPORT_MOROCCO_NOW');
    }
    return eligible;
  }

  // Entreprise specific logic
  if (entityType === 'Entreprise') {
    if (isExporter === true && isExportTurnoverEligible) {
      // POWER EXPORT (Target: PME < 200MDH)
      if (turnoverVal.max <= 200) {
        eligible.push('POWER_EXPORT');
      }

      // EXPORT MOROCCO NOW (Target: Usually larger, but we allow overlap if eligible for export)
      // We keep the > 5MDH preference for EMN to distinguish, or if the user wants strictly > 2M for all
      // The user prompt grouped them. Let's allow EMN if turnover is significant enough (e.g. > 5) 
      // OR strictly follow the "Export Eligible" flag.
      // Standard practice: EMN is for confirmed exporters.
      if (turnoverVal.min >= 5) {
        eligible.push('EXPORT_MOROCCO_NOW');
      } else {
        // If between 2 and 5 (or 1 and 5 for artisanat), maybe only Power Export?
        // Let's assume low turnover = Power Export only.
      }
    }
  }

  return eligible;
};