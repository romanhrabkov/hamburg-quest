import clsx from 'clsx'
import Link from 'next/link'
import type { ComponentProps, ReactNode, Ref } from 'react'

const base =
  'press inline-flex min-h-12 items-center justify-center rounded-control border px-5 py-2 text-center font-semibold transition-colors duration-(--motion-state)'

const variants = {
  primary:
    'border-magenta bg-magenta text-white hover:border-magenta-deep hover:bg-magenta-deep active:border-magenta-deep active:bg-magenta-deep',
  outline: 'border-slate bg-white text-ink hover:bg-mist active:bg-rule',
}

type Variant = keyof typeof variants

/** One element for the press response to move, so the target stays still. */
const Label = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center justify-center gap-2">{children}</span>
)

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ComponentProps<'button'> & { variant?: Variant }) {
  return (
    <button
      type="button"
      {...props}
      className={clsx(
        base,
        variants[variant],
        'disabled:border-rule disabled:bg-mist disabled:text-slate',
        className,
      )}
    >
      <Label>{children}</Label>
    </button>
  )
}

export function ButtonLink({
  variant = 'primary',
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link {...props} className={clsx(base, variants[variant], className)}>
      <Label>{children}</Label>
    </Link>
  )
}

const underlined =
  'decoration-magenta underline decoration-2 underline-offset-4 transition-colors duration-(--motion-state) hover:text-magenta'

export function TextLink({ className, ...props }: ComponentProps<'a'>) {
  return <a {...props} className={clsx(underlined, className)} />
}

/** For a minor action beside the main one. Looks like a link, keeps a full touch target. */
export function TextButton({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      {...props}
      className={clsx('min-h-11 min-w-11 rounded-small font-semibold', underlined, className)}
    />
  )
}

/** Asks before progress is removed. Focus starts on the button that keeps it. */
export function ConfirmDialog({
  ref,
  titleId,
  title,
  children,
  keep,
  confirm,
  onConfirm,
}: {
  ref: Ref<HTMLDialogElement>
  titleId: string
  title: string
  children: ReactNode
  keep: string
  confirm: string
  onConfirm: () => void
}) {
  return (
    <dialog ref={ref} aria-labelledby={titleId} className="dialog">
      <h2 id={titleId} className="text-xl">
        {title}
      </h2>
      <p className="mt-2">{children}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button
          variant="outline"
          onClick={(event) => event.currentTarget.closest('dialog')?.close()}
        >
          {keep}
        </Button>
        <Button
          onClick={(event) => {
            event.currentTarget.closest('dialog')?.close()
            onConfirm()
          }}
        >
          {confirm}
        </Button>
      </div>
    </dialog>
  )
}
