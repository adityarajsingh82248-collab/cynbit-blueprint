import { Check } from 'lucide-react'; import { STEPS } from '../../constants/discovery';
export function Progress({ step }) { return <ol className="progress" aria-label="Discovery progress">{STEPS.map((name, index) => <li key={name} className={index === step ? 'active' : index < step ? 'done' : ''}><span>{index < step ? <Check size={14}/> : index + 1}</span><b>{name}</b></li>)}</ol>; }

