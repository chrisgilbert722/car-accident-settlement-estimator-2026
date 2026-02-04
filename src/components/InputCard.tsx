import { CarAccidentInput } from '../logic/carAccidentCalculations';
interface Props { inputs: CarAccidentInput; setInputs: React.Dispatch<React.SetStateAction<CarAccidentInput>>; }
export default function InputCard({ inputs, setInputs }: Props) {
    const update = <K extends keyof CarAccidentInput>(key: K, value: CarAccidentInput[K]) => setInputs(prev => ({ ...prev, [key]: value }));
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Injury Severity</label><select value={inputs.injurySeverity} onChange={e => update('injurySeverity', e.target.value as CarAccidentInput['injurySeverity'])}><option value="none">No Injury</option><option value="minor">Minor</option><option value="moderate">Moderate</option><option value="severe">Severe</option></select></div>
                <div className="input-group"><label>Vehicle Damage Level</label><select value={inputs.vehicleDamageLevel} onChange={e => update('vehicleDamageLevel', e.target.value as CarAccidentInput['vehicleDamageLevel'])}><option value="minor">Minor</option><option value="moderate">Moderate</option><option value="major">Major</option><option value="totaled">Totaled</option></select></div>
                <div className="input-group"><label>Medical Treatment Length</label><select value={inputs.medicalTreatmentLength} onChange={e => update('medicalTreatmentLength', e.target.value as CarAccidentInput['medicalTreatmentLength'])}><option value="none">None</option><option value="days">Days</option><option value="weeks">Weeks</option><option value="months">Months</option><option value="ongoing">Ongoing</option></select></div>
                <div className="input-group"><label>Liability Clarity</label><select value={inputs.liabilityClarity} onChange={e => update('liabilityClarity', e.target.value as CarAccidentInput['liabilityClarity'])}><option value="clear">Clear (Other Party at Fault)</option><option value="partial">Partial Fault</option><option value="disputed">Disputed</option></select></div>
                <div className="input-group"><label>Know Insurance Policy Limits?</label><select value={inputs.insuranceLimitsAwareness} onChange={e => update('insuranceLimitsAwareness', e.target.value as CarAccidentInput['insuranceLimitsAwareness'])}><option value="no">No</option><option value="yes">Yes</option></select></div>
            </div>
        </div>
    );
}
