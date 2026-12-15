import { Fragment, type CSSProperties } from 'react'
import type { Block, CardItem, GalleryItem, Img } from '../../types/caseStudy'
import { Button } from '../Button'
import { Reveal } from '../Reveal'

/** On navy sections text flips to ivory. */
export type Tone = 'light' | 'soft' | 'navy'

const pad2 = (n: number) => String(n).padStart(2, '0')

function BlockLabel({ children }: { children?: string }) {
  if (!children) return null
  return <p className="label text-coral">{children}</p>
}

/** Places a block in the content column (indented past the 437px eyebrow column on desktop). */
function Indented({ children }: { children: React.ReactNode }) {
  return <div className="lg:pl-[461px]">{children}</div>
}

export function Picture({ image, className = '', eager = false }: { image: Img; className?: string; eager?: boolean }) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? undefined : 'lazy'}
      decoding="async"
      className={`h-auto max-w-full ${className}`}
    />
  )
}

/** “Mockup / Browser” from Figma: white window with three dots and an address bar above the page. */
export function BrowserFrame({ image, eager = false }: { image: Img; eager?: boolean }) {
  return (
    <div className="w-full overflow-hidden rounded-[12px] bg-white shadow-mock">
      <div className="flex h-[30px] items-center gap-1.5 px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-coral" />
        <span className="size-2 rounded-full bg-[#d8d3c4]" />
        <span className="size-2 rounded-full bg-[#d8d3c4]" />
        <span className="ml-3 h-3 w-2/5 rounded-full bg-soft-blue" />
      </div>
      <Picture image={image} eager={eager} className="block w-full" />
    </div>
  )
}

function Cards({ items, variant, tone }: { items: CardItem[]; variant: 'soft' | 'white' | 'navy' | 'outline'; tone: Tone }) {
  const box = {
    soft: 'bg-soft-blue',
    white: 'bg-white',
    navy: 'bg-navy text-ivory',
    outline: 'border border-ivory/70',
  }[variant]
  const body = variant === 'navy' || variant === 'outline' || tone === 'navy' ? '' : 'text-muted'
  const heading = variant === 'navy' || variant === 'outline' ? 'text-ivory' : 'text-navy'
  return (
    <ul className={`grid gap-6 ${items.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
      {items.map((item, i) => (
        <li key={item.title} className={`flex flex-col gap-3.5 rounded-[18px] p-7 ${box}`}>
          <span className="label text-coral">{pad2(i + 1)}</span>
          <h4 className={`font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.012em] ${heading}`}>{item.title}</h4>
          <p className={`text-sm leading-[1.5] ${body}`}>{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

const galleryCols = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
} as const

/** Full-width soft-blue panel of screens with captions under each. */
export function Gallery({ items, columns }: { items: GalleryItem[]; columns?: 1 | 2 | 3 | 4 | 5 }) {
  const cols = columns ?? (Math.min(Math.max(items.length, 1), 5) as 1 | 2 | 3 | 4 | 5)
  // Fewer items than columns (e.g. one phone in a 3-up row): lay out only the filled columns,
  // in a grid narrowed to their share of the width, so the row sits centred at its intended size.
  const short = items.length > 0 && items.length < cols
  const gridCols = short ? galleryCols[items.length as 1 | 2 | 3 | 4] : galleryCols[cols]
  return (
    <div className="rounded-[20px] bg-soft-blue px-5 py-10 sm:px-10 lg:px-[60px] lg:py-16">
      <div className={`mx-auto ${cols <= 3 && items.length < 4 ? 'max-w-[1040px]' : ''}`}>
      <ul
        className={`mx-auto grid items-start gap-x-8 gap-y-12 ${gridCols} ${short ? 'md:max-w-[calc((100%+2rem)*var(--fill)-2rem)]' : ''}`}
        style={short ? ({ '--fill': items.length / cols } as CSSProperties) : undefined}
      >
        {items.map((item) => (
          <li key={item.image.src}>
            <figure className="flex flex-col items-center gap-4">
              {item.frame === 'browser' ? (
                <BrowserFrame image={item.image} />
              ) : (
                <Picture image={item.image} className="mx-auto w-full" />
              )}
              {item.caption && <figcaption className="w-full text-sm leading-[1.5] text-muted">{item.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}

function Paragraphs({ text, size, tone }: { text: string | string[]; size: 'body' | 'lead'; tone: Tone }) {
  const paras = Array.isArray(text) ? text : [text]
  const cls =
    size === 'lead'
      ? `text-[clamp(1.375rem,1.9vw,1.625rem)] leading-[1.25] tracking-[-0.014em] ${tone === 'navy' ? 'text-ivory' : 'text-navy'}`
      : `text-[17px] leading-[1.5] ${tone === 'navy' ? 'text-ivory/80' : 'text-muted'}`
  return (
    <div className="flex flex-col gap-4">
      {paras.map((p) => (
        <p key={p} className={cls}>
          {p}
        </p>
      ))}
    </div>
  )
}

export function BlockView({ block, tone }: { block: Block; tone: Tone }) {
  const onNavy = tone === 'navy'
  switch (block.type) {
    case 'text':
      return (
        <Indented>
          <div className="flex flex-col gap-5">
            <BlockLabel>{block.label}</BlockLabel>
            <Paragraphs text={block.text} size={block.size ?? 'body'} tone={tone} />
          </div>
        </Indented>
      )

    case 'quote':
      return (
        <Indented>
          <figure className="flex flex-col gap-3.5">
            <BlockLabel>{block.label}</BlockLabel>
            <blockquote
              className={`font-serif text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.15] tracking-[-0.014em] italic ${onNavy ? 'text-ivory' : 'text-navy'}`}
            >
              {block.text}
            </blockquote>
          </figure>
        </Indented>
      )

    case 'columns':
      return (
        <Indented>
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            {block.items.map((item) => (
              <div key={item.title} className="flex flex-col gap-3.5">
                <h4 className={`font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.012em] ${onNavy ? 'text-ivory' : 'text-navy'}`}>
                  {item.title}
                </h4>
                <p className={`text-[17px] leading-[1.5] ${onNavy ? 'text-ivory/80' : 'text-muted'}`}>{item.text}</p>
              </div>
            ))}
          </div>
        </Indented>
      )

    case 'cards':
      return (
        <Indented>
          <div className="flex flex-col gap-5">
            <BlockLabel>{block.label}</BlockLabel>
            <Cards items={block.items} variant={block.variant} tone={tone} />
          </div>
        </Indented>
      )

    case 'flows':
      return (
        <div className="flex flex-col gap-[18px]">
          <BlockLabel>{block.label}</BlockLabel>
          <ul className="flex flex-col gap-[18px]">
            {block.flows.map((flow) => (
              <li key={flow.name} className="flex flex-col gap-3 md:flex-row md:items-center md:gap-2.5">
                <h4 className="w-[190px] shrink-0 font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.012em] text-navy">{flow.name}</h4>
                <ol className="flex flex-wrap items-center gap-2.5">
                  {flow.steps.map((step, i) => (
                    <Fragment key={step}>
                      {i > 0 && (
                        <li aria-hidden="true" className="text-[17px] leading-[1.5] text-cobalt">
                          →
                        </li>
                      )}
                      <li className="rounded-full border border-[#d8d3c4] bg-white px-4 py-2.5 text-sm leading-[1.5] text-navy">{step}</li>
                    </Fragment>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </div>
      )

    case 'gallery':
      return (
        <div className="flex flex-col gap-[18px]">
          <BlockLabel>{block.label}</BlockLabel>
          <Reveal>
            <Gallery items={block.items} columns={block.columns} />
          </Reveal>
        </div>
      )

    case 'image':
      return (
        <Reveal>
          <figure className="flex flex-col gap-4">
            <div className={block.panel ? 'rounded-[20px] bg-soft-blue p-5 sm:p-10 lg:p-[60px]' : ''}>
              {/* Large collages get small on phones, so the image opens full size in a new tab. */}
              <a href={block.image.src} target="_blank" rel="noreferrer" className="block cursor-zoom-in" aria-label={`${block.image.alt} (open full size)`}>
                <Picture image={block.image} className="mx-auto w-full rounded-[12px]" />
              </a>
            </div>
            <p className={`label md:hidden ${onNavy ? 'text-ivory/70' : 'text-muted'}`} aria-hidden="true">
              Tap image to view full size
            </p>
            {block.caption && <figcaption className={`text-sm leading-[1.5] ${onNavy ? 'text-ivory/80' : 'text-muted'}`}>{block.caption}</figcaption>}
          </figure>
        </Reveal>
      )

    case 'feature':
      return (
        <div className="flex flex-col gap-12">
          <div className="grid gap-8 lg:grid-cols-[437px_1fr] lg:gap-6">
            <div className="flex flex-col gap-2">
              <p className="label text-coral">{block.eyebrow}</p>
              <h3 className="font-display text-[clamp(1.75rem,2.3vw,2.125rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-navy">
                {block.title}
              </h3>
            </div>
            <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {block.notes.map((note) => (
                <div key={note.label} className="flex flex-col gap-2">
                  <dt className={`label ${note.highlight ? 'text-cobalt' : 'text-muted'}`}>{note.label}</dt>
                  <dd className="text-[17px] leading-[1.5] text-navy">{note.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Reveal>
            <Gallery items={block.gallery} />
          </Reveal>
        </div>
      )

    case 'button':
      return (
        <Indented>
          <Button href={block.href} variant={onNavy ? 'outline-light' : 'outline'}>
            {block.label}
          </Button>
        </Indented>
      )
  }
}
