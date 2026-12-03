import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpRight,
  ArrowDown,
  MapPin,
  ShieldCheck,
  Radio,
  Users,
  Heart,
  MoveUpRight,
} from 'lucide-react'
import { getPhotos, navigation, donationURL, type Photo } from '@/lib/pdc'
import { Header, Reveal, Counter, Gallery, PublicForm, DogMark } from './interactive'
export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.22em]">
      <span className="h-1.5 w-1.5 bg-[#F47721]" />
      {children}
    </p>
  )
}
export function Button({
  href,
  children,
  light = false,
}: {
  href: string
  children: React.ReactNode
  light?: boolean
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-between gap-8 border px-6 py-4 text-[11px] font-semibold transition-colors ${light ? 'border-white/60 text-white hover:bg-white hover:text-black' : 'border-[#F47721] bg-[#F47721] text-black hover:bg-[#ff8a49]'}`}
    >
      {children}
      <ArrowUpRight
        size={16}
        className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
      />
    </Link>
  )
}
export function PhotoView({
  photo,
  className = '',
  priority = false,
}: {
  photo?: Photo
  className?: string
  priority?: boolean
}) {
  return (
    <div className={`relative overflow-hidden bg-[#c5bdab] ${className}`}>
      {photo && (
        <Image
          src={photo.url}
          alt={photo.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover transition-transform duration-1000 hover:scale-[1.035]"
        />
      )}
    </div>
  )
}
export async function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header links={navigation} />
      {children}
      <section className="bg-[#242c23] px-6 py-16 text-white md:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-24">
          <div>
            <Kicker>Stay connected to the wild</Kicker>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
              Good news. From the field.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
              Stories of hope, conservation updates, and ways to make a difference. Join our pack.
            </p>
          </div>
          <div className="md:pt-6">
            <PublicForm newsletter />
          </div>
        </div>
      </section>
      <footer className="bg-[#171717] px-6 py-14 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-[2fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <DogMark />
                <span className="font-heading text-lg font-bold leading-tight">
                  PAINTED DOG
                  <br />
                  CONSERVATION
                </span>
              </div>
              <p className="mt-5 max-w-xs text-xs leading-6 text-white/55">
                Protecting wildlife. Preserving our wild spaces.
                <br />
                From Zimbabwe, for a wilder world.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-10 gap-y-4 text-xs text-white/70">
              {navigation.slice(1).map(([l, u]) => (
                <Link key={u} href={u} className="hover:text-[#f58a4d]">
                  {l}
                </Link>
              ))}
            </div>
            <div className="text-xs leading-7 text-white/70">
              <p className="mb-3 text-[10px] uppercase tracking-widest text-white">
                Find us in the wild
              </p>
              <p>PO Box 72, Dete, Zimbabwe</p>
              <a href="mailto:info@painteddog.org">info@painteddog.org</a>
              <br />
              <a href="tel:+263772162852">+263 (0)772 162 852</a>
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-4 pt-7 text-[10px] text-white/40">
            <p>© {new Date().getFullYear()} Painted Dog Conservation · PVO 13/2005</p>
            <p>
              Wildlife imagery: Painted Dog Conservation ·{' '}
              <a href="https://www.painteddog.org" className="underline">
                Official organisation website
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
export function ImpactStats() {
  return (
    <section className="border-y border-black/10 bg-[#f1efe7] px-6 py-11 md:px-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
        {[
          [30000, '+', 'Snares removed', 'Since 2001'],
          [14000, '+', 'Young minds inspired', 'Bush Camp attendees · as of 2024'],
          [2002, '', 'A place to recover', 'Rehabilitation facility opened'],
          [2005, '', 'Rooted in Zimbabwe', 'Registered as PVO 13/2005'],
        ].map(([n, s, t, d]) => (
          <div key={t} className="border-l border-black/15 pl-6">
            <p className="font-heading text-4xl font-medium tracking-tighter md:text-5xl">
              {Number(n) > 2100 ? <Counter value={Number(n)} suffix={String(s)} /> : n}
              <span className="text-[#dd6428]">.</span>
            </p>
            <p className="mt-3 text-xs font-semibold">{t}</p>
            <p className="mt-1 text-[10px] text-black/50">{d}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-7 max-w-7xl text-[9px] text-black/45">
        Source: PDC official conservation, education and organisational pages. Historical totals,
        not live counters.{' '}
        <Link href="/impact" className="underline">
          Explore the evidence
        </Link>
      </p>
    </section>
  )
}
