import './StepList.css'

export type Step = { label: string; status: string; result?: 'done' | 'failed' }

export function StepList({ steps }: { steps: Step[] }) {
  return (
    <ul className="step-list">
      {steps.map(({ label, status, result }) => (
        <li key={label} className={result}>
          {label}
          <span>{status}</span>
        </li>
      ))}
    </ul>
  )
}
