'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ArrowRight, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { Photo } from '@/lib/pdc'

export function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65 }}
    >
      {children}
    </motion.div>
  )
}
export function Header({ links }: { links: readonly (readonly [string, string])[] }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const path = usePathname()
  const transparent = path === '/' && !scrolled && !open
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    setOpen(false)
  }, [path])
  return (
    <header
      className={`${path === '/' ? 'fixed' : 'sticky'} inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${transparent ? 'border-white/20 bg-transparent text-white' : 'border-black/10 bg-cream text-ink'}`}
    >
      <div className="mx-auto flex min-h-24 max-w-[1600px] items-center justify-between gap-5 px-6 lg:px-12">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="Painted Dog Conservation home"
        >
          <DogMark />
          <span className="hidden font-heading text-xs font-extrabold leading-snug tracking-widest sm:block">
            PAINTED DOG
            <br />
            CONSERVATION
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          {links.map(([label, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={path === url ? 'page' : undefined}
              className={`group relative py-3 text-[11px] font-medium ${path === url ? 'text-orange' : ''}`}
            >
              {label}
              <span
                className={`absolute inset-x-0 bottom-1 h-px origin-left bg-orange transition-transform duration-300 ${path === url ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
              />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a
            href="https://donate.wildnet.org/?fund=Painted_Dog__"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-6 bg-orange px-5 py-4 text-[10px] font-bold tracking-widest text-ink transition-colors hover:bg-white"
          >
            DONATE{' '}
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
          <button
            className="p-2 xl:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="grid max-h-[calc(100svh-96px)] overflow-y-auto border-t border-black/10 bg-cream px-7 py-5 text-ink xl:hidden"
        >
          {links.map(([label, url], i) => (
            <Link
              className="flex items-center gap-5 border-b border-black/10 py-4 font-heading text-xl font-bold"
              key={url}
              href={url}
              onClick={() => setOpen(false)}
            >
              <span className="text-[10px] font-normal text-orange">0{i + 1}</span>
              {label}
              <ArrowUpRight size={18} className="ml-auto" />
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
export function DogMark() {
  return (
    <Image
      src="/brand/pdc-logo.png"
      alt="Painted Dog Conservation emblem"
      width={64}
      height={64}
      className="h-16 w-16 object-contain"
    />
  )
}
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        if (r.bottom > 0 && r.top < innerHeight)
          el.style.transform = `translate3d(0,${Math.max(-35, Math.min(35, -r.top * 0.06))}px,0) scale(1.1)`
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      cancelAnimationFrame(frame)
    }
  }, [reduced])
  return (
    <div ref={ref} className="absolute inset-0 will-change-transform">
      {children}
    </div>
  )
}
export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(value)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ob = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      let start: number
      const frame = (t: number) => {
        start ??= t
        const p = Math.min((t - start) / 1400, 1)
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
      ob.disconnect()
    })
    ob.observe(el)
    return () => ob.disconnect()
  }, [value])
  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  )
}
export function Gallery({ photos, preview = false }: { photos: Photo[]; preview?: boolean }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<Photo | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visible = (
    filter === 'All'
      ? photos
      : photos.filter((p) =>
          filter === 'Painted dogs'
            ? ['hero', 'painted-dogs'].includes(p.role)
            : filter === 'Community & education'
              ? ['community', 'education'].includes(p.role)
              : ['fieldwork', 'research'].includes(p.role),
        )
  ).slice(0, preview ? 3 : 60)
  function show(p: Photo) {
    setSelected(p)
    dialog.current?.showModal()
  }
  function step(n: number) {
    if (!selected) return
    const i = visible.findIndex((p) => p.id === selected.id)
    setSelected(visible[(i + n + visible.length) % visible.length])
  }
  return (
    <>
      {!preview && (
        <div className="mb-9 flex flex-wrap gap-3">
          {['All', 'Painted dogs', 'Conservation', 'Community & education'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`border px-5 py-3 text-xs ${filter === f ? 'border-[#171717] bg-[#171717] text-white' : 'border-black/20 hover:border-orange-600'}`}
            >
              {f}
            </button>
          ))}
        </div>
      )}
      <div
        className={
          preview ? 'grid gap-5 md:grid-cols-3' : 'columns-1 gap-5 sm:columns-2 lg:columns-3'
        }
      >
        {visible.map((p, i) => (
          <button
            className="group relative mb-5 block w-full break-inside-avoid overflow-hidden bg-[#dedbd2] text-left"
            key={p.id}
            onClick={() => show(p)}
            aria-label={`Enlarge: ${p.alt}`}
          >
            <Image
              src={p.url}
              alt={p.alt}
              width={p.width}
              height={p.height}
              sizes="(max-width: 700px) 100vw, 33vw"
              className={`${preview ? 'h-80' : 'h-auto min-h-60'} w-full object-cover transition-transform duration-700 group-hover:scale-105`}
            />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-6 pb-6 pt-16 text-xs text-white">
              {p.caption}
              <ArrowUpRight size={19} />
            </span>
          </button>
        ))}
      </div>
      {!visible.length && (
        <p className="py-12">Photographs will appear here as the team adds them.</p>
      )}
      <dialog
        ref={dialog}
        className="fixed m-auto h-[90vh] w-[94vw] max-w-6xl bg-[#171b16] p-5 text-white backdrop:bg-black/90"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        <button
          onClick={() => dialog.current?.close()}
          aria-label="Close photograph"
          className="absolute right-5 top-5 z-10 bg-black/60 p-3"
        >
          <X />
        </button>
        {selected && (
          <>
            <div className="relative h-[75vh]">
              <Image
                src={selected.url}
                alt={selected.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 pt-4">
              <p className="text-sm">
                {selected.caption}
                <span className="mt-1 block text-[10px] text-white/60">{selected.credit}</span>
              </p>
              <div className="flex">
                <button aria-label="Previous photograph" className="p-3" onClick={() => step(-1)}>
                  <ChevronLeft />
                </button>
                <button aria-label="Next photograph" className="p-3" onClick={() => step(1)}>
                  <ChevronRight />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
export function PublicForm({ newsletter = false }: { newsletter?: boolean }) {
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState('')
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setBusy(true)
    setResult('')
    try {
      const data = Object.fromEntries(new FormData(form))
      const res = await fetch('/api/pdc-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          kind: newsletter ? 'newsletter' : 'contact',
          consent: data.consent === 'on',
        }),
      })
      const body = await res.json()
      setResult(body.message)
      if (res.ok) form.reset()
    } catch {
      setResult('Unable to connect. Please try again or email info@painteddog.org.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} className="space-y-5">
      {!newsletter && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-xs">
              Your name
              <input
                name="name"
                required
                maxLength={100}
                className="mt-2 w-full border border-current/25 bg-transparent p-4"
              />
            </label>
            <label className="text-xs">
              Email address
              <input
                type="email"
                name="email"
                required
                maxLength={254}
                className="mt-2 w-full border border-current/25 bg-transparent p-4"
              />
            </label>
          </div>
          <label className="block text-xs">
            I'm interested in
            <select
              name="topic"
              className="mt-2 w-full border border-current/25 bg-[#f7f5ef] p-4 text-black"
            >
              {['General enquiry', 'Volunteering', 'Partnerships', 'Education', 'Visit us'].map(
                (x) => (
                  <option key={x}>{x}</option>
                ),
              )}
            </select>
          </label>
          <label className="block text-xs">
            Your message
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={5000}
              rows={5}
              className="mt-2 w-full border border-current/25 bg-transparent p-4"
            />
          </label>
        </>
      )}
      {newsletter && (
        <label className="flex border-b border-white/40">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            placeholder="Your email address"
            required
            maxLength={254}
            className="min-w-0 flex-1 bg-transparent py-5 text-sm outline-none placeholder:text-white/60"
          />
          <button
            disabled={busy}
            aria-label="Request newsletter subscription"
            className="px-3 text-[#ff8b4d] hover:text-white"
          >
            <ArrowRight />
          </button>
        </label>
      )}
      <label className="flex items-start gap-3 text-[11px] leading-relaxed opacity-75">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-orange-600" />
        {newsletter
          ? 'I agree to receive conservation updates and understand I can unsubscribe by contacting PDC.'
          : 'I consent to PDC using these details to respond to my enquiry.'}
      </label>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      {!newsletter && (
        <button
          disabled={busy}
          className="flex items-center gap-10 bg-[#F47721] px-7 py-4 text-xs font-bold text-black"
        >
          {busy ? 'Sending…' : 'Send your message'}
          <ArrowUpRight size={17} />
        </button>
      )}
      <p role="status" className="text-sm leading-relaxed">
        {busy ? 'Submitting…' : result}
      </p>
    </form>
  )
}
