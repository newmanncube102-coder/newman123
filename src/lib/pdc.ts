import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

export const donationURL = 'https://donate.wildnet.org/?fund=Painted_Dog__'
export const navigation = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Conservation', '/conservation'],
  ['Community & Education', '/community'],
  ['Our Impact', '/impact'],
  ['Gallery', '/gallery'],
  ['Get Involved', '/get-involved'],
  ['Contact', '/contact'],
] as const

export type Photo = {
  id: string | number
  url: string
  alt: string
  role: string
  caption: string
  credit: string
  width: number
  height: number
}

export const getPhotos = unstable_cache(async (): Promise<Photo[]> => {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'media',
    overrideAccess: false,
    where: { siteRole: { exists: true } },
    sort: 'createdAt',
    limit: 60,
    depth: 0,
  })
  return docs.filter(doc => doc.url).map(doc => ({
    id: doc.id, url: doc.url!, alt: doc.alt, role: doc.siteRole ?? '',
    caption: doc.caption ?? '', credit: doc.credit ?? '',
    width: doc.width ?? 1600, height: doc.height ?? 1000,
  }))
}, ['pdc-photographs-v1'], { tags: ['pdc-media'] })
