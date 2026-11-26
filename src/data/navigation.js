/**
 * Shared navigation structure and Sample Preview modal definitions.
 * Centralizes unbuilt page previews so Navbar, Footer, Home, and About stay consistent.
 */
export const NAV_LINKS = [
  { label: 'Home', to: '/', type: 'route' },
  { label: 'About', to: '/about', type: 'route' },
  {
    label: 'Services',
    type: 'preview',
    preview: {
      icon: '✦',
      description:
        'Explore our full menu of luxury treatments — from signature hair transformations and advanced skincare rituals to nail artistry and wellness therapies. Each service is curated for a bespoke, five-star experience.',
      highlights: [
        'Signature Hair Styling & Colouring',
        'Advanced Skin Treatments',
        'Nail Art & Luxury Manicures',
        'Scalp Wellness Rituals',
      ],
    },
  },
  {
    label: 'Bridal Studio',
    type: 'preview',
    preview: {
      icon: '♦',
      description:
        'Your wedding day, perfected. Our Bridal Studio offers exclusive pre-wedding consultations, bridal trials, and full wedding-day glam packages tailored to your vision.',
      highlights: [
        'Bridal Hair & Makeup Trials',
        'Full Bridal Party Packages',
        'Pre-Wedding Skincare Programs',
        'On-Location Bridal Services',
      ],
    },
  },
  {
    label: 'Gallery',
    type: 'preview',
    preview: {
      icon: '◈',
      description:
        'A curated portfolio of our finest work — editorial transformations, bridal moments, and everyday luxury. Witness the artistry behind every look we create.',
      highlights: [
        'Before & After Transformations',
        'Bridal Portfolio',
        'Editorial & Shoots',
        'Client Spotlights',
      ],
    },
  },
  {
    label: 'Packages',
    type: 'preview',
    preview: {
      icon: '❋',
      description:
        'Thoughtfully bundled experiences designed for ultimate indulgence. Choose from seasonal collections, memberships, or bespoke packages crafted just for you.',
      highlights: [
        'Seasonal Luxury Bundles',
        'Monthly Membership Plans',
        'Gift Packages',
        'Corporate & Group Packages',
      ],
    },
  },
  {
    label: 'Contact',
    type: 'preview',
    preview: {
      icon: '◎',
      description:
        "Reach our team for inquiries, directions, or to arrange a private consultation. We're here to make your experience seamless from first touch to final look.",
      highlights: [
        'Visit Our Salon',
        'WhatsApp & Phone',
        'Email Inquiries',
        'Private Event Booking',
      ],
    },
  },
]

export function getPreviewByLabel(label) {
  const match = NAV_LINKS.find((item) => item.label === label && item.preview)
  if (!match) return null
  return { label: match.label, ...match.preview }
}
