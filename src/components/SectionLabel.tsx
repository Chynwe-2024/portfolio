import dot from '../assets/icons/dot.svg'

/** PF / Section Label: coral dot + “( Label )”. */
export function SectionLabel({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`label flex items-center gap-2.5 ${light ? 'text-ivory' : 'text-navy'}`}>
      <img src={dot} alt="" width={7} height={7} className="size-[7px]" />
      {children}
    </p>
  )
}
