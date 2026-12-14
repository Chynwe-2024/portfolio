import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { processSteps } from '../data/site'

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="container-page flex flex-col items-center gap-14 pt-28 pb-20 lg:gap-[72px] lg:pt-40">
      <div className="flex flex-col items-center gap-7 text-center">
        <SectionLabel>( My process )</SectionLabel>
        <h2 id="process-title" className="display-xl text-navy">
          A <span className="serif-accent text-cobalt">calm,</span> clear
          <br />
          design process
        </h2>
      </div>

      <ol className="grid w-full gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {processSteps.map((step, i) => {
          const last = i === processSteps.length - 1
          return (
            <li key={step.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <div
                  className={`flex h-full min-h-[440px] flex-col justify-between gap-8 rounded-[20px] p-7 xl:h-[500px] ${last ? 'bg-navy' : 'bg-soft-blue'}`}
                >
                  <p
                    className={`font-display text-[30px] leading-[1.15] font-semibold tracking-[-0.02em] ${last ? 'text-coral' : 'text-cobalt'}`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <img src={step.illustration} alt="" width={266} height={176} loading="lazy" className="aspect-[266/176] w-full" />
                  <div className={`flex flex-col gap-3 ${last ? 'text-ivory' : ''}`}>
                    <h3 className={`font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.012em] ${last ? '' : 'text-navy'}`}>
                      {step.title}
                    </h3>
                    <p className={`text-sm leading-[1.5] ${last ? 'opacity-80' : 'text-muted'}`}>{step.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
