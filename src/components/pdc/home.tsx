import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowDown, MapPin } from 'lucide-react'
import { getPhotos } from '@/lib/pdc'
import { Shell, Kicker, Button, PhotoView, ImpactStats } from './editorial'
import { Reveal, Gallery, Parallax } from './interactive'

export default async function Home() {
  const photos = await getPhotos()
  const hero = photos.find((p) => p.role === 'hero')
  const dogs = photos.filter((p) => p.role === 'painted-dogs')
  const field = photos.find((p) => p.role === 'fieldwork')
  const education = photos.filter((p) => p.role === 'education')
  return (
    <Shell>
      <main>
        <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-ink text-white">
          <Parallax>
            {hero && (
              <Image
                src={hero.url}
                alt={hero.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-[62%_center] brightness-75 motion-safe:animate-[cinema_16s_ease-out_forwards]"
              />
            )}
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-black/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />
          <div className="relative mx-auto w-full max-w-[1600px] px-7 pb-28 pt-40 md:px-16 lg:px-20">
            <Reveal>
              <Kicker>Zimbabwe. Our home. Their last wild spaces.</Kicker>
              <h1 className="mt-8 font-heading text-[clamp(44px,6.7vw,104px)] font-extrabold leading-[.99] tracking-[-.055em]">
                WILD BY NATURE.
                <br />
                WORTH
                <br />
                <span className="text-orange">PROTECTING.</span>
              </h1>
              <p className="mt-8 max-w-sm text-sm font-light leading-7 text-white/85 md:max-w-md md:text-base">
                Protecting Africa's painted dogs.
                <br />
                Preserving our wild spaces.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-7">
                <Button href="/about">Explore Our Mission</Button>
                <Link
                  href="/conservation"
                  className="group flex items-center gap-5 border-b border-white/50 py-3 text-xs"
                >
                  Discover Our Work{' '}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="absolute inset-x-7 bottom-8 flex items-center justify-between border-t border-white/30 pt-6 md:inset-x-16 lg:inset-x-20">
            <a
              href="#our-purpose"
              className="flex items-center gap-4 text-[9px] uppercase tracking-[.2em]"
            >
              <ArrowDown size={17} className="motion-safe:animate-bounce" />
              The story begins here
            </a>
            <p className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-white/70">
              <MapPin size={13} className="text-orange" />
              Hwange, Zimbabwe
            </p>
          </div>
        </section>
        <section id="our-purpose" className="bg-cream px-7 py-20 md:px-16 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-24">
            <div className="relative pb-9 pr-8 md:pr-12">
              <PhotoView photo={dogs[1] ?? hero} className="aspect-[4/5] max-h-[620px]" />
              <span className="absolute bottom-0 right-0 bg-orange px-7 py-6 font-heading text-lg font-extrabold leading-tight md:text-2xl">
                EVERY DOG.
                <br />
                EVERY CHANCE.
              </span>
              <p className="mt-4 text-[9px] uppercase tracking-widest text-black/50">
                01 / A future worth fighting for
              </p>
            </div>
            <Reveal>
              <Kicker>Our mission</Kicker>
              <h2 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-.045em] md:text-6xl">
                Their survival.
                <br />
                Our shared
                <br />
                <span className="text-[#b84c0d]">responsibility.</span>
              </h2>
              <p className="mt-7 max-w-md text-sm leading-7 text-black/65">
                Extraordinary. Intensely social. Fiercely loyal. Africa’s painted dogs are unlike
                any other species — and their future is far from certain.
              </p>
              <p className="mt-4 max-w-md text-sm leading-7 text-black/65">
                On the edge of Zimbabwe’s Hwange National Park, we bring together frontline
                protection, scientific research, and community-led conservation. Because protecting
                the wild means standing together.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-12 border-b border-black/40 pb-3 text-xs font-semibold"
              >
                This is Painted Dog Conservation <ArrowUpRight size={18} />
              </Link>
            </Reveal>
          </div>
        </section>
        <section className="relative isolate min-h-[700px] overflow-hidden bg-ink text-white">
          <Parallax>
            {dogs[1] && (
              <Image
                src={dogs[1].url}
                alt={dogs[1].alt}
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />
          <div className="relative mx-auto max-w-[1600px] px-7 py-24 md:px-16 lg:px-20">
            <Reveal>
              <Kicker>Meet Lycaon pictus / The painted dog</Kicker>
              <h2 className="max-w-2xl font-heading text-5xl font-extrabold leading-[1.05] tracking-[-.045em] md:text-7xl">
                One of a kind.
                <br />
                Never alone.
              </h2>
              <p className="mt-7 max-w-sm text-sm leading-7 text-white/75">
                No two coats are the same. Every individual is irreplaceable. In the wild, the pack
                hunts together, raises its pups together, and cares for its injured.
              </p>
              <div className="mt-10 flex max-w-sm gap-10 border-t border-white/30 pt-6">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-orange">
                    Conservation status
                  </p>
                  <p className="mt-2 font-heading text-xl font-bold">Endangered</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-orange">
                    Their strength
                  </p>
                  <p className="mt-2 font-heading text-xl font-bold">The pack</p>
                </div>
              </div>
              <div className="mt-8">
                <Button href="/conservation#species" light>
                  Discover their world
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
        <section className="bg-cream px-7 py-20 md:px-16 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-7">
              <div>
                <Kicker>Our conservation work</Kicker>
                <h2 className="max-w-2xl font-heading text-4xl font-extrabold leading-[1.1] tracking-[-.045em] md:text-6xl">
                  Purpose on the ground.
                  <br />
                  Hope in the wild.
                </h2>
              </div>
              <Link
                href="/conservation"
                className="flex items-center gap-10 border-b border-black/30 pb-3 text-xs"
              >
                All our programmes <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
              {[
                [
                  '01',
                  'Protecting the pack',
                  'Daily patrols. Snares removed. Lives protected.',
                  field,
                  '/conservation',
                ],
                [
                  '02',
                  'Understanding the wild',
                  'Research that turns knowledge into protection.',
                  hero,
                  '/conservation',
                ],
              ].map(([n, t, d, p, u]) => (
                <Link
                  key={String(n)}
                  href={String(u)}
                  className="group relative flex min-h-[480px] flex-col justify-end overflow-hidden bg-ink p-8 text-white md:min-h-[590px]"
                >
                  <PhotoView
                    photo={typeof p === 'object' ? p : undefined}
                    className="absolute! inset-0 transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/10" />
                  <div className="relative">
                    <p className="mb-5 text-[10px] tracking-widest text-orange">
                      {String(n)} / FIELD NOTES
                    </p>
                    <h3 className="font-heading text-3xl font-extrabold tracking-tight">
                      {String(t)}
                    </h3>
                    <p className="mt-3 text-xs leading-6 text-white/70">{String(d)}</p>
                    <span className="mt-7 flex items-center justify-between border-t border-white/40 pt-5 text-xs">
                      Explore Project <ArrowUpRight size={20} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-ink px-7 py-20 text-white md:px-16 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[.8fr_1.3fr] md:items-center md:gap-24">
            <Reveal>
              <Kicker>Conservation in action</Kicker>
              <h2 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-.04em] md:text-6xl">
                Not just a job.
                <br />A calling.
              </h2>
              <p className="mt-7 text-sm leading-7 text-white/65">
                Behind every painted dog given another chance is someone who refuses to give up. Our
                scouts, trackers, and researchers bring local knowledge and extraordinary dedication
                to the field, every day.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-10 border-b border-white/40 pb-3 text-xs"
              >
                Meet the people behind PDC <ArrowUpRight size={18} />
              </Link>
            </Reveal>
            <div>
              <PhotoView photo={field} className="aspect-[4/3]" />
              <div className="mt-5 flex justify-between gap-4 text-[9px] uppercase tracking-widest text-white/50">
                <span>In the field / Zimbabwe</span>
                <span>A commitment without an off-season</span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-cream px-7 pb-6 pt-20 md:px-16">
          <div className="mx-auto max-w-7xl">
            <Kicker>Our impact / The work adds up</Kicker>
            <h2 className="mb-12 font-heading text-4xl font-extrabold tracking-tight md:text-6xl">
              Small actions. Lasting change.
            </h2>
          </div>
        </section>
        <ImpactStats />
        <section className="bg-cream px-7 py-24 md:px-16 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-24">
            <div className="relative pb-16 pr-12">
              <PhotoView photo={education[0]} className="aspect-[4/3]" />
              <div className="absolute bottom-0 right-0 w-1/2 border-8 border-cream">
                <PhotoView photo={education[1] ?? education[0]} className="aspect-square" />
              </div>
              <span className="absolute bottom-7 left-0 max-w-40 text-[9px] uppercase leading-5 tracking-widest text-black/50">
                A connection to nature.
                <br />A possibility for tomorrow.
              </span>
            </div>
            <Reveal>
              <Kicker>Community & education</Kicker>
              <h2 className="font-heading text-4xl font-extrabold leading-[1.1] tracking-[-.045em] md:text-6xl">
                The next generation.
                <br />
                <span className="text-[#b84c0d]">A wilder future.</span>
              </h2>
              <p className="mt-7 text-sm leading-7 text-black/65">
                Conservation begins with a connection. Through the Wilton Nsimango Children’s Bush
                Camp, school outreach, and local partnerships, we help young people experience the
                wildlife on their doorstep.
              </p>
              <p className="mt-4 text-sm leading-7 text-black/65">
                When communities thrive, wildlife has a better chance to thrive too.
              </p>
              <div className="mt-8">
                <Button href="/community">Meet tomorrow’s guardians</Button>
              </div>
            </Reveal>
          </div>
        </section>
        <section className="border-t border-black/15 bg-cream px-7 py-20 md:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <Kicker>Through our lens</Kicker>
                <h2 className="font-heading text-4xl font-extrabold tracking-[-.045em] md:text-6xl">
                  Life worth protecting.
                </h2>
              </div>
              <Link
                href="/gallery"
                className="flex items-center gap-10 border-b border-black/40 pb-3 text-xs"
              >
                Into the gallery <ArrowUpRight size={18} />
              </Link>
            </div>
            <Gallery
              photos={photos.filter((p) =>
                ['hero', 'painted-dogs', 'fieldwork', 'education'].includes(p.role),
              )}
            />
          </div>
        </section>
        <section className="relative overflow-hidden bg-orange px-7 py-20 md:px-16 md:py-28">
          <div className="relative mx-auto max-w-7xl">
            <Kicker>We are their bigger pack</Kicker>
            <h2 className="max-w-5xl font-heading text-[clamp(38px,6.1vw,88px)] font-extrabold leading-[1.04] tracking-[-.05em]">
              THE FUTURE OF THE
              <br />
              PAINTED DOG
              <br />
              STARTS WITH US.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link
                href="/get-involved"
                className="group inline-flex items-center gap-12 bg-ink px-7 py-5 text-xs text-white transition-colors hover:bg-white hover:text-ink"
              >
                Support Conservation{' '}
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1"
                />
              </Link>
              <p className="max-w-xs text-xs leading-6 text-black/70">
                Every patrol. Every child inspired.
                <br />
                Every painted dog given another chance.
              </p>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  )
}
