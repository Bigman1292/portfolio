import type { Flow } from '../projects'

// Architecture as a numbered list: real text, so it reads correctly for screen readers and fits any width.
function Architecture({ flows }: { flows: Flow[] }) {
  return (
    <details className="mt-5">
      <summary className="w-fit font-bold">Architecture</summary>
      <div className="mt-5 space-y-8">
        {flows.map((flow) => (
          <div key={flow.title}>
            <h4 className="font-bold">{flow.title}</h4>
            <ol className="mt-2 list-decimal space-y-2 pl-6">
              {flow.steps.map((step) => (
                <li key={step.label}>
                  {step.label}
                  {step.planned && <span className="text-accent"> (planned)</span>}
                  {step.detail && <span className="small block text-muted-foreground">{step.detail}</span>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </details>
  )
}

export default Architecture
