export default function CoverPage() {
  return (
    <div className="h-full w-full relative overflow-hidden">
      <img
        src="/tennis_cover_temp.png"
        alt="South Bay Area Tennis Wall Map cover"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute bottom-8 right-8 -rotate-6 origin-bottom-right">
        <div className="bg-paper/95 border-2 border-ink px-5 py-3 shadow-card">
          <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-terracotta mb-1">
            Get better at tennis!
          </p>
          <p className="font-display text-3xl leading-none text-ink">
            Let's start from
          </p>
          <p className="font-display text-3xl leading-none text-ink">
            hitting the wall.
          </p>
        </div>
      </div>
    </div>
  )
}
