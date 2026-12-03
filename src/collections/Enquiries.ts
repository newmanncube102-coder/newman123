import type { CollectionConfig } from 'payload'

const staff = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: {
    useAsTitle: 'name',
    group: 'Community',
    defaultColumns: ['name', 'email', 'topic', 'createdAt'],
  },
  access: {
    create: ({ req }) => req.context.publicForm === true,
    read: staff,
    update: staff,
    delete: staff,
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 100 },
    {
      name: 'email',
      type: 'email',
      required: true,
      validate: (value: unknown) =>
        (typeof value === 'string' && value.length <= 254 && /^\S+@\S+\.\S+$/.test(value)) ||
        'A valid email address is required.',
    },
    {
      name: 'topic',
      type: 'select',
      required: true,
      options: ['General enquiry', 'Volunteering', 'Partnerships', 'Education', 'Visit us'],
    },
    { name: 'message', type: 'textarea', required: true, minLength: 10, maxLength: 5000 },
    {
      name: 'consent',
      type: 'checkbox',
      required: true,
      validate: (value: unknown) => value === true || 'Consent is required.',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: ['new', 'in-progress', 'resolved'],
      access: { create: staff, update: staff },
    },
  ],
}

export const NewsletterRequests: CollectionConfig = {
  slug: 'newsletter-requests',
  admin: { useAsTitle: 'email', group: 'Community' },
  access: {
    create: ({ req }) => req.context.publicForm === true,
    read: staff,
    update: staff,
    delete: staff,
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      validate: (value: unknown) =>
        (typeof value === 'string' && value.length <= 254 && /^\S+@\S+\.\S+$/.test(value)) ||
        'A valid email address is required.',
    },
    {
      name: 'consent',
      type: 'checkbox',
      required: true,
      validate: (value: unknown) => value === true || 'Consent is required.',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'requested',
      options: ['requested', 'subscribed', 'unsubscribed'],
      access: { create: staff, update: staff },
    },
  ],
}
