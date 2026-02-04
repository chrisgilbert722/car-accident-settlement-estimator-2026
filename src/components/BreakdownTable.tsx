import { CarAccidentResult, CarAccidentInput } from '../logic/carAccidentCalculations';
interface Props { result: CarAccidentResult; inputs: CarAccidentInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const injuryLabels: Record<string, string> = { none: 'No Injury', minor: 'Minor', moderate: 'Moderate', severe: 'Severe' };
    const damageLabels: Record<string, string> = { minor: 'Minor', moderate: 'Moderate', major: 'Major', totaled: 'Totaled' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Injury Severity</td><td style={{ textAlign: 'right' }}>{injuryLabels[inputs.injurySeverity]}</td></tr>
                <tr><td>Vehicle Damage</td><td style={{ textAlign: 'right' }}>{damageLabels[inputs.vehicleDamageLevel]}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Property Damage</td><td style={{ textAlign: 'right' }}>{fmt(result.propertyDamageComponent)}</td></tr>
                <tr><td>Medical Costs (Avg)</td><td style={{ textAlign: 'right' }}>{fmt(result.medicalComponent)}</td></tr>
                <tr><td>Pain & Suffering Range</td><td style={{ textAlign: 'right' }}>{fmt(result.painSufferingLow)} – {fmt(result.painSufferingHigh)}</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Estimated Settlement Range</td><td style={{ textAlign: 'right' }}>{fmt(result.settlementLow)} – {fmt(result.settlementHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
