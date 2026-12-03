import type { CollectionConfig } from 'payload'

import { createFolderField, createTagField } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

function refreshPublicImages() {
  // CLI ingestion has no Next request cache; Admin writes do.
  try {
    revalidateTag('pdc-media', { expire: 0 })
    for (const path of ['/', '/about', '/conservation', '/community', '/impact', '/gallery', '/get-involved', '/contact']) revalidatePath(path)
  } catch {
    console.info('Public image cache will refresh on the next Publish (CLI context).')
  }
}

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [({ doc }) => { refreshPublicImages(); return doc }],
    afterDelete: [({ doc }) => { refreshPublicImages(); return doc }],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    { name: 'siteRole', type: 'select', options: ['hero', 'painted-dogs', 'research', 'community', 'education', 'fieldwork'], admin: { description: 'Select a role to include this photograph on the PDC website.' } },
    { name: 'caption', type: 'text' },
    { name: 'credit', type: 'text' },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  upload: {
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=3600, s-maxage=3600')
      return headers
    },
  },
}
