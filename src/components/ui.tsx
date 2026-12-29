import clsx from 'clsx'
import Link from 'next/link'
import type { ComponentProps } from 'react'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 border-2 px-5 py-2 text-center font-semibold transition-colors'

const variants = {
  primary: 'border-magenta bg-magenta text-white hover:border-magenta-deep hover:bg-magenta-deep',
  ink: 'border-ink bg-ink text-white hover:bg-slate',
  outline: 'border-ink bg-white text-ink hover:bg-mist',
}

type Variant = keyof typeof variants

export function Button({
  variant = 'primary',
  className,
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
    />
  )
}

export function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={clsx(base, variants[variant], className)} />
}

export function TextLink({ className, ...props }: ComponentProps<'a'>) {
  return (
    <a
      {...props}
      className={clsx(
        'decoration-magenta hover:text-magenta underline decoration-2 underline-offset-4',
        className,
      )}
    />
  )
}

export function TextAnswer({
  label,
  value,
  onChange,
  numeric = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  numeric?: boolean
}) {
  return (
    <label className="mt-4 block font-semibold">
      {label}
      <input
        type="text"
        inputMode={numeric ? 'numeric' : 'text'}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        maxLength={40}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="border-ink mt-1.5 block h-14 w-full border-2 bg-white px-4 text-xl font-bold"
      />
    </label>
  )
}
