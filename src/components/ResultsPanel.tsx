import { CarAccidentResult } from '../logic/carAccidentCalculations';
interface Props { result: CarAccidentResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (
        <div className="results-panel">
            <h2>Estimated Settlement Range</h2>
            <div className="hero-number">{fmt(result.settlementLow)} – {fmt(result.settlementHigh)}</div>
            <div className="hero-label">Informational estimate only – not legal advice</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.propertyDamageComponent)}</div><div className="stat-label">Property Damage</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.medicalComponent)}</div><div className="stat-label">Medical (Avg)</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.painSufferingHigh)}</div><div className="stat-label">Pain/Suffering</div></div>
            </div>
        </div>
    );
}
