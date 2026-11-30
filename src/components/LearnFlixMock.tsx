/**
 * Illustrated, code-drawn preview of the LearnFlix interface.
 * Used until real exported screens are added (see `cover` in content.ts).
 * Purely decorative — the parent supplies the accessible label.
 */
const rows = [
  {
    label: 'Continue learning',
    tiles: ['from-[#e50914] to-[#7a0b10]', 'from-[#f59e0b] to-[#b45309]', 'from-[#2563eb] to-[#1e3a8a]', 'from-[#10b981] to-[#065f46]'],
    progress: [72, 40, 88, 25],
  },
  {
    label: 'Trending in Design',
    tiles: ['from-[#a855f7] to-[#581c87]', 'from-[#ec4899] to-[#831843]', 'from-[#14b8a6] to-[#134e4a]', 'from-[#f97316] to-[#7c2d12]'],
    progress: null,
  },
]

export function LearnFlixMock() {
  return (
    <div aria-hidden="true" className="flex h-full w-full select-none flex-col overflow-hidden bg-[#0b0b0c] text-white">
      {/* Top bar */}
      <div className="flex shrink-0 items-center justify-between px-[5%] py-[2.2%]">
        <span className="text-[2.6cqw] font-extrabold tracking-tight text-[#e50914]">LEARNFLIX</span>
        <div className="flex items-center gap-[2cqw]">
          {['Home', 'Courses', 'My List'].map((l) => (
            <span key={l} className="text-[1.5cqw] text-white/70">
              {l}
            </span>
          ))}
          <span className="size-[2.8cqw] rounded-full bg-gradient-to-br from-amber-300 to-rose-500" />
        </div>
      </div>

      {/* Hero banner */}
      <div className="relative mx-[5%] shrink-0 overflow-hidden rounded-[1.2cqw] bg-gradient-to-r from-[#1a0507] via-[#3b0a0f] to-[#b8070f] px-[5%] py-[3.5%]">
        <div className="absolute -right-[8%] -top-[40%] size-[40cqw] rounded-full bg-[#e50914]/30 blur-2xl" />
        <p className="relative text-[1.3cqw] font-semibold uppercase tracking-[0.2em] text-white/60">Featured course</p>
        <p className="relative mt-[1.2cqw] max-w-[60%] text-[3.8cqw] font-bold leading-tight">UX Design Fundamentals</p>
        <div className="relative mt-[2cqw] flex gap-[1.2cqw]">
          <span className="rounded-[0.6cqw] bg-white px-[2.2cqw] py-[0.9cqw] text-[1.5cqw] font-bold text-black">▶ Start learning</span>
          <span className="rounded-[0.6cqw] bg-white/20 px-[2.2cqw] py-[0.9cqw] text-[1.5cqw] font-semibold">+ My List</span>
        </div>
      </div>

      {/* Rows */}
      <div className="flex min-h-0 flex-1 flex-col gap-[2.4cqw] overflow-hidden px-[5%] pb-[2%] pt-[3%]">
        {rows.map((row) => (
          <div key={row.label}>
            <p className="mb-[1.2cqw] text-[1.6cqw] font-semibold text-white/85">{row.label}</p>
            <div className="grid grid-cols-4 gap-[1.4cqw]">
              {row.tiles.map((tile, i) => (
                <div key={tile} className={`relative aspect-[16/7] overflow-hidden rounded-[0.8cqw] bg-gradient-to-br ${tile}`}>
                  {row.progress && (
                    <div className="absolute inset-x-0 bottom-0 h-[0.6cqw] bg-white/25">
                      <div className="h-full bg-[#e50914]" style={{ width: `${row.progress[i]}%` }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
