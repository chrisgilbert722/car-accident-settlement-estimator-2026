export interface CarAccidentInput {
    injurySeverity: 'none' | 'minor' | 'moderate' | 'severe';
    vehicleDamageLevel: 'minor' | 'moderate' | 'major' | 'totaled';
    medicalTreatmentLength: 'none' | 'days' | 'weeks' | 'months' | 'ongoing';
    liabilityClarity: 'clear' | 'partial' | 'disputed';
    insuranceLimitsAwareness: 'yes' | 'no';
}

export interface CarAccidentResult {
    settlementLow: number;
    settlementHigh: number;
    propertyDamageComponent: number;
    medicalComponent: number;
    painSufferingLow: number;
    painSufferingHigh: number;
    avgSettlement: number;
}

export function calculateCarAccident(input: CarAccidentInput): CarAccidentResult {
    // Vehicle damage bases
    const vehicleDamageBases: Record<string, { low: number; high: number }> = {
        minor: { low: 500, high: 2500 },
        moderate: { low: 2500, high: 8000 },
        major: { low: 8000, high: 20000 },
        totaled: { low: 10000, high: 40000 }
    };

    // Medical costs by treatment length
    const medicalCostBases: Record<string, { low: number; high: number }> = {
        none: { low: 0, high: 500 },
        days: { low: 500, high: 3000 },
        weeks: { low: 3000, high: 15000 },
        months: { low: 15000, high: 75000 },
        ongoing: { low: 50000, high: 250000 }
    };

    // Injury severity multipliers for pain and suffering
    const injuryMultipliers: Record<string, { low: number; high: number }> = {
        none: { low: 0, high: 0.5 },
        minor: { low: 1.0, high: 2.0 },
        moderate: { low: 2.0, high: 4.0 },
        severe: { low: 4.0, high: 7.0 }
    };

    // Liability clarity impact
    const liabilityMultipliers: Record<string, number> = {
        clear: 1.0,
        partial: 0.7,
        disputed: 0.5
    };

    // Insurance limits awareness adjustment (no = may undervalue claim)
    const insuranceAdjustment = input.insuranceLimitsAwareness === 'yes' ? 1.0 : 0.85;

    const vehicleDamage = vehicleDamageBases[input.vehicleDamageLevel];
    const medicalCosts = medicalCostBases[input.medicalTreatmentLength];
    const injuryMult = injuryMultipliers[input.injurySeverity];
    const liabilityMult = liabilityMultipliers[input.liabilityClarity];

    // Property damage component
    const propertyDamageComponent = Math.round((vehicleDamage.low + vehicleDamage.high) / 2 * liabilityMult);

    // Medical component
    const medicalComponent = Math.round((medicalCosts.low + medicalCosts.high) / 2);

    // Pain and suffering
    const painSufferingLow = Math.round(medicalCosts.low * injuryMult.low * liabilityMult * insuranceAdjustment);
    const painSufferingHigh = Math.round(medicalCosts.high * injuryMult.high * liabilityMult * insuranceAdjustment);

    // Total settlement
    const settlementLow = Math.round((vehicleDamage.low + medicalCosts.low + painSufferingLow) * liabilityMult * insuranceAdjustment);
    const settlementHigh = Math.round((vehicleDamage.high + medicalCosts.high + painSufferingHigh) * liabilityMult * insuranceAdjustment);

    return {
        settlementLow,
        settlementHigh,
        propertyDamageComponent,
        medicalComponent,
        painSufferingLow,
        painSufferingHigh,
        avgSettlement: Math.round((settlementLow + settlementHigh) / 2)
    };
}
