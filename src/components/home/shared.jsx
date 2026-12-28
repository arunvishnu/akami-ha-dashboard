import { cn } from '../../lib/utils'

export function Tile({ className, children }) {
  return (
    <section className={cn('relative overflow-hidden rounded-[28px] border border-white/[0.06] bg-card', className)}>
      {children}
    </section>
  )
}

export function RoundButton({ on, className, ...props }) {
  return (
    <button
      className={cn(
        'h-11 w-11 shrink-0 rounded-full flex items-center justify-center border border-white/10 transition disabled:opacity-30',
        on ? 'bg-primary/20 text-primary shadow-[0_0_18px_rgba(255,122,26,0.35)]' : 'bg-white/[0.06] hover:bg-white/10',
        className,
      )}
      {...props}
    />
  )
}

export function Pill({ on, className, ...props }) {
  return (
    <button
      className={cn(
        'flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm font-medium backdrop-blur transition disabled:opacity-40',
        on ? 'bg-primary/20 text-primary' : 'bg-white/[0.07] hover:bg-white/[0.12]',
        className,
      )}
      {...props}
    />
  )
}
