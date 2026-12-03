import type { Flow } from '../../projects'
import { ArrowDownIcon } from './icons'

// Architecture diagram as an ordered list of boxes: real text, so it reads correctly for screen readers,
// follows the theme, and fits any width. Built steps: glossy bubble with a neon edge glow. Planned: dashed.
function Architecture({ flows }: { flows: Flow[] }) {
  return (
    <details className="mt-6">
      <summary className="cursor-pointer font-display text-sm font-bold tracking-wider text-accent uppercase">
        Architecture
      </summary>
      <div className="mt-4 space-y-6">
        {flows.map((flow) => (
          <div key={flow.title}>
            <h4 className="font-display text-xs font-bold tracking-wider uppercase">{flow.title}</h4>
            <ol className="mt-2 max-w-md">
              {flow.steps.map((step, index) => (
                <li key={step.label}>
                  {index > 0 && (
                    <div className="flex justify-center py-1 text-accent">
                      <ArrowDownIcon />
                    </div>
                  )}
                  <div
                    className={
                      step.planned
                        ? 'rounded-2xl border-2 border-dashed border-muted-foreground/60 px-4 py-2.5'
                        : 'rounded-2xl border border-(--panel-border) bg-(--panel) px-4 py-2.5 shadow-[0_0_16px_-4px_var(--neon-blue)]'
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
