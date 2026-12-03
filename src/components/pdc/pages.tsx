import Link from 'next/link'
import { ArrowUpRight, Mail, Phone, MapPin, Download } from 'lucide-react'
import { getPhotos, donationURL } from '@/lib/pdc'
import { Shell, Kicker, PhotoView, Button, ImpactStats } from './editorial'
import { Gallery, PublicForm, Reveal } from './interactive'
const content = {
  about: {
    label: 'About Painted Dog Conservation',
    title: 'A future for the wild.\nBuilt together.',
    description:
      'Rooted in Zimbabwe. Connected by a belief that protecting painted dogs means protecting the landscapes and communities that share their world.',
    role: 'fieldwork',
  },
  conservation: {
    label: 'Our conservation work',
    title: 'On the ground.\nFor the pack.',
    description:
      'From removing a single snare to understanding an entire landscape, conservation is a daily commitment. Every individual matters.',
    role: 'painted-dogs',
  },
  community: {
    label: 'Community & education',
    title: 'Conservation begins\nwith connection.',
    description:
      'A lasting future for wildlife starts with people. We connect young minds to nature and support the communities living alongside painted dogs.',
    role: 'education',
  },
  impact: {
    label: 'Our impact',
    title: 'Real work.\nLasting possibilities.',
    description:
      'Behind every conservation outcome are people, patience, and evidence. Explore our work and the research that helps guide it.',
    role: 'hero',
  },
  gallery: {
    label: 'The PDC field journal',
    title: 'Extraordinary lives.\nUnforgettable moments.',
    description:
      'Painted dogs, the people who protect them, and a landscape worth standing up for. A window into our world.',
    role: 'painted-dogs',
  },
  'get-involved': {
    label: 'Become part of the pack',
    title: 'Their next chapter\ncould start with you.',
    description:
      'Give, collaborate, visit, or help a young person discover the wild. There is more than one way to protect a painted dog.',
    role: 'hero',
  },
  contact: {
    label: 'Let’s connect',
    title: 'Every conversation\ncan make a difference.',
    description:
      'Have a question about conservation, partnerships, education, or a visit? We would love to hear from you.',
    role: 'community',
  },
} as const
export type PageKey = keyof typeof content
const programmes = [
  [
    'Anti-poaching & habitat protection',
    'Trained scouts patrol the areas bordering Hwange National Park, working with the Zimbabwe Parks & Wildlife Management Authority and Forestry Commission. Removing wire snares protects painted dogs and the wider wildlife community.',
    'fieldwork',
  ],
  [
    'Research & pack monitoring',
    'Radio collars, field observations, and photographic identification help the team understand pack behaviour, identify injuries, and respond to emerging threats. Samples also support disease screening and DNA research.',
    'painted-dogs',
  ],
  [
    'Rescue, veterinary care & rehabilitation',
    'Opened in 2002, the rehabilitation facility provides a place for injured, sick, and orphaned painted dogs to recover. Minimal handling supports the goal of returning dogs to their families in the wild wherever possible.',
    'hero',
  ],
] as const
export default async function InnerPage({ kind }: { kind: PageKey }) {
  const p = content[kind]
  const photos = await getPhotos()
  return (
    <Shell>
      <main>
        <section
          className={`relative isolate overflow-hidden ${
            ['conservation', 'gallery'].includes(kind)
              ? 'flex min-h-[560px] items-end bg-ink text-white md:min-h-[660px]'
              : kind === 'impact'
                ? 'grid bg-ink text-white md:grid-cols-[1.4fr_1fr]'
                : kind === 'contact'
                  ? 'grid bg-cream md:grid-cols-[1.4fr_1fr]'
                  : 'grid bg-cream md:min-h-[530px] md:grid-cols-[1.1fr_1fr]'
          }`}
        >
          {['conservation', 'gallery'].includes(kind) && (
            <>
              <PhotoView
                photo={photos.find((x) => x.role === p.role)}
                className="absolute! inset-0 -z-20"
                priority
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />
            </>
          )}
          <div className="relative px-7 py-16 md:px-16 md:py-24">
            <Kicker>{p.label}</Kicker>
            <h1 className="whitespace-pre-line font-heading text-[clamp(38px,4.6vw,72px)] font-extrabold leading-[1.06] tracking-[-.05em]">
              {p.title}
            </h1>
            <p
              className={`mt-7 max-w-lg text-sm leading-7 ${['conservation', 'gallery', 'impact'].includes(kind) ? 'text-white/70' : 'text-black/65'}`}
            >
              {p.description}
            </p>
          </div>
          {!['conservation', 'gallery'].includes(kind) && (
            <PhotoView
              photo={photos.find((x) => x.role === p.role)}
              className={kind === 'contact' ? 'm-7 min-h-64 md:my-14 md:mr-16 md:ml-0' : 'min-h-72'}
              priority
            />
          )}
        </section>
        {kind === 'about' && (
          <>
            <section className="mx-auto grid max-w-7xl gap-12 px-7 py-20 md:grid-cols-2 md:px-10">
              <div>
                <Kicker>Our story</Kicker>
                <h2 className="font-heading text-4xl font-extrabold tracking-tight">
                  Science brought us here.
                  <br />
                  People move us forward.
                </h2>
              </div>
              <div className="space-y-5 text-sm leading-7 text-black/65">
                <p>
                  PDC evolved from scientific research in Hwange National Park in the mid-1990s. The
                  research revealed a difficult reality: many painted dog deaths outside the park
                  were caused by snares, traffic accidents, and shootings.
                </p>
                <p>
                  Understanding the threats was only the beginning. A lasting response meant
                  combining direct protection, research, rehabilitation, and education with
                  practical benefits for local communities.
                </p>
                <p className="border-l-2 border-orange-600 pl-5 text-xl text-black">
                  Our mission: to protect and increase the range and numbers of painted dogs.
                </p>
                <p>
                  Our conservation philosophy places the individual at its heart — human and animal
                  alike — and looks beyond a single species to the health of a shared landscape.
                </p>
              </div>
            </section>
            <section className="bg-[#f0eee6] px-7 py-16 md:px-16">
              <div className="mx-auto max-w-7xl">
                <Kicker>A story still unfolding</Kicker>
                <div className="grid gap-8 md:grid-cols-4">
                  {[
                    [
                      'Mid-1990s',
                      'The research begins',
                      'Scientific work in Hwange shapes a people-centred conservation model.',
                    ],
                    [
                      '2002',
                      'A safe place to recover',
                      'The rehabilitation facility opens for injured and orphaned painted dogs.',
                    ],
                    [
                      '2004',
                      'Learning for a wilder future',
                      'The Children’s Bush Camp opens, connecting local children to nature.',
                    ],
                    [
                      '2007',
                      'Opening our doors',
                      'The Interpretive Hall welcomes visitors to the painted dog’s world.',
                    ],
                  ].map(([y, t, d]) => (
                    <div key={y} className="border-t border-black/20 pt-6">
                      <p className="text-2xl text-orange-700">{y}</p>
                      <h3 className="my-4 font-heading font-semibold">{t}</h3>
                      <p className="text-xs leading-6 text-black/60">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            <section className="mx-auto max-w-7xl px-7 py-20 md:px-10">
              <Kicker>The people behind the purpose</Kicker>
              <h2 className="font-heading text-4xl font-extrabold tracking-tight">
                Local knowledge. Shared commitment.
              </h2>
              <div className="my-10 grid gap-8 md:grid-cols-3">
                {[
                  ['Peter Blinston', 'Executive Director'],
                  ['David Kuvawoga', 'Director of Operations'],
                  ['Wilton Nsimango', 'Education and Community Development Programs Director'],
                ].map(([n, r]) => (
                  <div className="border-t border-black/20 pt-5" key={n}>
                    <h3 className="font-heading text-xl font-semibold">{n}</h3>
                    <p className="mt-2 text-xs leading-6 text-black/55">{r}</p>
                  </div>
                ))}
              </div>
              <a
                className="text-sm underline underline-offset-8"
                href="https://www.painteddog.org/meet-the-team-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Meet the full PDC team on our official website ↗
              </a>
              <div className="mt-16 grid gap-6 border-t border-black/15 pt-10 md:grid-cols-2">
                <h2 className="font-heading text-3xl font-semibold">
                  Stronger through partnership.
                </h2>
                <div>
                  <p className="text-sm leading-7 text-black/60">
                    PDC works with the Wildlife Conservation Network, Zimbabwe Parks & Wildlife
                    Management Authority, Forestry Commission, and local communities. Each brings
                    something essential to a future where wildlife can thrive.
                  </p>
                  <div className="mt-7">
                    <Button href="/contact">Talk about a partnership</Button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
        {kind === 'conservation' && (
          <>
            <section className="mx-auto max-w-7xl px-7 py-16 md:px-10">
              {programmes.map(([t, d, r], i) => (
                <Reveal key={t}>
                  <article className="grid gap-10 border-b border-black/15 py-12 md:grid-cols-2 md:items-center md:gap-20">
                    <PhotoView
                      photo={photos.find((x) => x.role === r)}
                      className={`h-80 ${i % 2 ? 'md:order-2' : ''}`}
                    />
                    <div>
                      <Kicker>0{i + 1} / Conservation in action</Kicker>
                      <h2 className="font-heading text-3xl font-extrabold tracking-tight">{t}</h2>
                      <p className="mt-5 text-sm leading-7 text-black/60">{d}</p>
                      <details className="mt-6 border-t border-black/15 pt-4">
                        <summary className="cursor-pointer text-xs font-semibold">
                          Why this work matters
                        </summary>
                        <p className="mt-4 text-xs leading-6 text-black/60">
                          Painted dogs move beyond protected boundaries. Connecting monitoring,
                          rapid response, and community partnerships helps address threats across
                          the landscapes they need to survive.
                        </p>
                      </details>
                    </div>
                  </article>
                </Reveal>
              ))}
            </section>
            <section id="species" className="bg-[#262f25] px-7 py-20 text-white md:px-16">
              <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
                <div>
                  <Kicker>Lycaon pictus</Kicker>
                  <h2 className="font-heading text-4xl font-semibold">
                    Painted by nature.
                    <br />
                    Bound by family.
                  </h2>
                </div>
                <div className="space-y-5 text-sm leading-7 text-white/65">
                  <p>
                    African painted dogs are highly social carnivores. Their uniquely patterned
                    coats help researchers identify individuals, while their strong family bonds
                    support collective hunting, pup care, and care for injured pack members.
                  </p>
                  <p>
                    Listed as Endangered on the IUCN Red List, they face habitat fragmentation,
                    snaring, disease, road traffic, and conflict with people. Their future depends
                    on connected habitats and coexistence.
                  </p>
                  <a
                    href="https://www.painteddog.org/about-painted-dogs"
                    className="inline-block text-white underline underline-offset-8"
                  >
                    Read PDC’s species guide ↗
                  </a>
                </div>
              </div>
            </section>
          </>
        )}
        {kind === 'community' && (
          <>
            <section className="mx-auto grid max-w-7xl gap-12 px-7 py-20 md:grid-cols-2 md:px-10">
              <div>
                <Kicker>Wilton Nsimango Children’s Bush Camp</Kicker>
                <h2 className="font-heading text-4xl font-extrabold tracking-tight">
                  Four days can change
                  <br />a lifetime.
                </h2>
                <p className="mt-6 text-sm leading-7 text-black/60">
                  Set in teak woodland on the edge of Hwange National Park, Bush Camp gives local
                  grade-six children a free, four-day introduction to wildlife, ecology, and
                  conservation.
                </p>
                <p className="mt-5 text-sm leading-7 text-black/60">
                  More than 14,000 children had attended as of 2024, according to PDC. Through
                  first-hand encounters and experiential learning, the programme nurtures a personal
                  connection with nature.
                </p>
                <div className="mt-7">
                  <Button href="/get-involved">Support young conservationists</Button>
                </div>
              </div>
              <PhotoView photo={photos.find((x) => x.role === 'education')} className="min-h-96" />
            </section>
            <section className="bg-[#f0eee6] px-7 py-16 md:px-16">
              <div className="mx-auto max-w-7xl">
                <Kicker>Connected communities. Healthier landscapes.</Kicker>
                <div className="grid gap-10 md:grid-cols-3">
                  {[
                    [
                      'Beyond the classroom',
                      'School visits, nature corners, conservation clubs, and creative workshops make environmental learning part of everyday life.',
                    ],
                    [
                      'Conservation that supports people',
                      'Community gardens, boreholes, and women’s livelihood projects connect environmental stewardship with food, water, and opportunity.',
                    ],
                    [
                      'Creativity meets innovation',
                      'The Iganyana Art Centre turns recovered snare wire into art. Computer-based learning at Bush Camp adds another way for young people to explore their world.',
                    ],
                  ].map(([t, d]) => (
                    <div key={t} className="border-t border-black/25 pt-6">
                      <h2 className="font-heading text-2xl font-semibold">{t}</h2>
                      <p className="mt-5 text-sm leading-7 text-black/60">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            <section className="mx-auto max-w-7xl px-7 py-16 md:px-10">
              <Kicker>Stories of connection</Kicker>
              <Gallery
                photos={photos.filter((x) => ['education', 'community'].includes(x.role))}
                preview
              />
            </section>
          </>
        )}
        {kind === 'impact' && (
          <>
            <ImpactStats />
            <section className="mx-auto max-w-7xl px-7 py-20 md:px-10">
              <Kicker>Accountability in the field</Kicker>
              <div className="grid gap-12 md:grid-cols-2">
                <h2 className="font-heading text-4xl font-extrabold tracking-tight">
                  Evidence, not estimates.
                </h2>
                <div className="text-sm leading-7 text-black/60">
                  <p>
                    Our impact spans wildlife protection, research, rehabilitation, and community
                    education. We do not present modelled or unverified totals as organisational
                    achievements.
                  </p>
                  <p className="mt-4">
                    The historical figures shown here are taken from PDC’s{' '}
                    <a
                      className="underline"
                      href="https://www.painteddog.org/our-conservation-programs"
                    >
                      conservation programmes
                    </a>{' '}
                    and{' '}
                    <a
                      className="underline"
                      href="https://www.painteddog.org/education-and-outreach-programs"
                    >
                      education programmes
                    </a>{' '}
                    pages. They should not be interpreted as a current-year impact dashboard.
                  </p>
                </div>
              </div>
              <h2 className="mb-8 mt-16 font-heading text-3xl font-semibold">
                From the field. On the record.
              </h2>
              {[
                ['2024', 'PDC Annual Research Report', 'PDC-Annual-Research-Report-2024.pdf'],
                [
                  '2023',
                  'Painted Dog Conservation Annual Report',
                  'Painted-Dog-Conservation-Annual-Report-2023-_FINALE.pdf',
                ],
                ['2021', 'PDC Annual Research Report', 'PDC-Annual-Research-Report_2021.pdf'],
              ].map(([y, t, f]) => (
                <a
                  href={`https://www.painteddog.org/s/${f}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={y}
                  className="flex items-center justify-between gap-6 border-t border-black/20 py-7 hover:text-orange-700"
                >
                  <span className="text-xs text-orange-700">{y}</span>
                  <span className="flex-1 font-heading text-lg font-semibold">{t}</span>
                  <span className="hidden text-xs sm:block">View PDF</span>
                  <Download size={19} />
                </a>
              ))}
              <p className="mt-8 text-xs text-black/50">
                Reports open the official PDC document.{' '}
                <a href="https://www.painteddog.org/publications" className="underline">
                  Browse all publications and scientific papers
                </a>
                .
              </p>
            </section>
          </>
        )}
        {kind === 'gallery' && (
          <section className="mx-auto max-w-7xl px-7 py-16 md:px-10">
            <Gallery photos={photos} />
            <p className="mt-10 text-xs text-black/50">
              Documentary photographs sourced from Painted Dog Conservation’s official website.
              Image credits appear in the full-screen viewer.
            </p>
          </section>
        )}
        {kind === 'get-involved' && (
          <>
            <section className="mx-auto grid max-w-7xl gap-12 px-7 py-20 md:grid-cols-2 md:px-10">
              <div>
                <Kicker>Give the wild a future</Kicker>
                <h2 className="font-heading text-4xl font-extrabold tracking-tight">
                  Your support.
                  <br />
                  Their fighting chance.
                </h2>
                <p className="mt-6 text-sm leading-7 text-black/60">
                  PDC relies on the generosity of supporters to sustain its conservation work in
                  Zimbabwe. Your gift supports the people, protection, research, and education
                  behind that mission.
                </p>
                <a
                  href={donationURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-10 bg-[#F47721] px-7 py-5 text-xs font-semibold"
                >
                  Donate securely through WCN <ArrowUpRight size={18} />
                </a>
                <p className="mt-4 text-[11px] leading-6 text-black/50">
                  You’ll leave this website for Wildlife Conservation Network’s official checkout,
                  with Painted Dog Conservation selected. Payment and tax-receipt details are
                  handled by WCN.
                </p>
              </div>
              <PhotoView
                photo={photos.find((x) => x.role === 'painted-dogs')}
                className="min-h-96"
              />
            </section>
            <section className="bg-[#eeece4] px-7 py-16 md:px-16">
              <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
                {[
                  [
                    'Share your skills',
                    'Volunteering',
                    'Interested in contributing your time or expertise? Ask the team about current opportunities and eligibility. We do not advertise unconfirmed placements.',
                  ],
                  [
                    'Build something lasting',
                    'Partnerships',
                    'Explore corporate partnerships, research collaborations, and practical support for conservation.',
                  ],
                  [
                    'Inspire a new generation',
                    'Education',
                    'Help sustain environmental education and meaningful encounters with nature for local children.',
                  ],
                ].map(([t, topic, d]) => (
                  <div key={t} className="border-t border-black/20 pt-6">
                    <h2 className="font-heading text-2xl font-semibold">{t}</h2>
                    <p className="my-5 text-sm leading-7 text-black/60">{d}</p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-6 text-xs font-semibold"
                    >
                      Enquire about {topic.toLowerCase()} <ArrowUpRight size={17} />
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
        {kind === 'contact' && (
          <section className="mx-auto grid max-w-7xl gap-16 px-7 py-20 md:grid-cols-2 md:px-10">
            <div>
              <Kicker>Talk to the team</Kicker>
              <h2 className="mb-8 font-heading text-3xl font-semibold">A direct line to PDC.</h2>
              <div className="space-y-7 text-sm leading-7 text-black/65">
                <a href="mailto:info@painteddog.org" className="flex items-center gap-4">
                  <Mail size={18} />
                  info@painteddog.org
                </a>
                <a href="tel:+263772162852" className="flex items-center gap-4">
                  <Phone size={18} />
                  +263 (0)772 162 852
                </a>
                <p className="flex items-start gap-4">
                  <MapPin size={20} className="mt-1 shrink-0" />
                  Painted Dog Conservation Visitor Centre
                  <br />
                  Opposite Hwange National Park Airport
                  <br />
                  Dete, Zimbabwe
                </p>
                <p className="text-xs">Postal address: PO Box 72, Dete, Zimbabwe</p>
                <p className="text-[10px]">
                  Contact details verified against{' '}
                  <a href="https://www.painteddog.org/contact-us" className="underline">
                    PDC’s official contact page
                  </a>
                  .
                </p>
              </div>
              <iframe
                title="Painted Dog Conservation Visitor Centre location"
                src="https://maps.google.com/maps?q=Painted%20Dog%20Conservation%20Visitor%20Centre%20Zimbabwe&t=&z=12&ie=UTF8&iwloc=&output=embed"
                className="mt-9 h-64 w-full border-0 grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <p className="mt-3 text-[10px] text-black/50">
                Please contact the team before planning your visit.
              </p>
            </div>
            <div>
              <Kicker>Start a conversation</Kicker>
              <h2 className="mb-8 font-heading text-3xl font-semibold">What’s on your mind?</h2>
              <PublicForm />
            </div>
          </section>
        )}
        {!['get-involved', 'contact'].includes(kind) && (
          <section className="bg-[#F47721] px-7 py-14 md:px-16">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight">
                The wild needs a bigger pack.
              </h2>
              <Link
                href="/get-involved"
                className="flex items-center gap-12 border-b border-black/40 pb-3 text-sm font-semibold"
              >
                Find your way to help <ArrowUpRight size={21} />
              </Link>
            </div>
          </section>
        )}
      </main>
    </Shell>
  )
}
