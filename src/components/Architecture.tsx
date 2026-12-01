import type { Flow } from '../projects'
import { ArrowDownIcon } from './icons'

// Architecture diagram as an ordered list of boxes: real text, so it reads correctly for screen readers,
// follows the theme, and fits any width. Built steps: solid border with a thick green edge. Planned: dashed.
function Architecture({ flows }: { flows: Flow[] }) {
  return (
    <details className="mt-6">
      <summary className="cursor-pointer font-mono text-sm font-bold text-accent uppercase underline decoration-2 underline-offset-4">
        Architecture
      </summary>
      <div className="mt-4 space-y-6">
        {flows.map((flow) => (
          <div key={flow.title}>
            <h4 className="font-mono text-sm font-bold uppercase">{flow.title}</h4>
            <ol className="mt-2 max-w-md">
              {flow.steps.map((step, index) => (
                <li key={step.label}>
                  {index > 0 && (
                    <div className="flex justify-center py-1">
                      <ArrowDownIcon />
                    </div>
                  )}
                  <div
                    className={
                      step.planned
                        ? 'border-2 border-dashed border-foreground px-3 py-2'
                        : 'border-2 border-l-8 border-foreground border-l-signal bg-background px-3 py-2'
                    }
                  >
                    <p className="text-sm font-bold">
                      {step.label}
                      {step.planned && <span className="font-normal text-muted-foreground"> (planned)</span>}
                    </p>
                    {step.detail && <p className="font-mono text-xs text-muted-foreground">{step.detail}</p>}
                  </div>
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
