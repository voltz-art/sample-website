import React, { useState, useEffect, useRef } from 'react';

// ============================================================================
// 1. CENTRALIZED BRAND CONFIGURATION (Easy client rebranding)
// ============================================================================
const SITE_CONFIG = {
  brandName: 'PULSEFORGE',
  brandSub: 'DIGITAL',
  fullName: 'PulseForge Digital',
  tagline: 'Digital Marketing Solution To Improve Your Business',
  phones: ['+91-9953366767', '+91-9123456789'],
  whatsappNumber: '919953366767',
  email: 'hello@pulseforgedigital.in',
  address: 'Suite 402, Horizon Tower, Sector 62, Noida, UP 201309',
  hours: 'Mon – Sat: 9:30 AM – 7:00 PM IST',
  copyrightYear: '2026',
  socials: {
    facebook: 'https://facebook.com',
    whatsapp: 'https://wa.me/919953366767',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com'
  },
  images: {
    subpageTeam1: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    subpageTeam2: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80',
    whoWeAre: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85',
    contactStudio: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80',
    footerStrip: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=80',
    contentEditorial: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=85'
  },
  stats: [
    { end: 240, prefix: '', suffix: '+', decimals: 0, label: 'Projects Delivered', accentColor: '#FBBF24' },
    { end: 312, prefix: '', suffix: '%', decimals: 0, label: 'Avg. Pipeline Lift', accentColor: '#10B981' },
    { end: 4.8, prefix: '', suffix: '/5', decimals: 1, label: 'Client Rating', accentColor: '#0EA5E9' },
    { end: 48, prefix: '₹', suffix: 'Cr+', decimals: 0, label: 'Revenue Driven', accentColor: '#F97316' }
  ]
};

// ============================================================================
// 2. INLINE LUCIDE-STYLE SVG ICONS (Zero external dependencies)
// ============================================================================
const Icon = ({ d, className = 'w-5 h-5', strokeWidth = 2, children }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {d ? <path d={d} /> : children}
  </svg>
);

const Icons = {
  Menu: (p) => <Icon {...p}><line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" /></Icon>,
  X: (p) => <Icon {...p}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></Icon>,
  ChevronDown: (p) => <Icon {...p} d="M6 9l6 6 6-6" />,
  ChevronRight: (p) => <Icon {...p} d="M9 18l6-6-6-6" />,
  ChevronLeft: (p) => <Icon {...p} d="M15 18l-6-6 6-6" />,
  ArrowUp: (p) => <Icon {...p}><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></Icon>,
  ArrowRight: (p) => <Icon {...p}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></Icon>,
  Mail: (p) => <Icon {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></Icon>,
  Phone: (p) => <Icon {...p} d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />,
  MapPin: (p) => <Icon {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></Icon>,
  Clock: (p) => <Icon {...p}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></Icon>,
  MessageCircle: (p) => <Icon {...p} d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />,
  Send: (p) => <Icon {...p}><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></Icon>,
  CheckCircle: (p) => <Icon {...p}><circle cx="12" cy="12" r="10" /><path d="M9 12l2 2 4-4" /></Icon>,
  Check: (p) => <Icon {...p} d="M20 6L9 17l-5-5" />,
  Star: ({ className = 'w-5 h-5', filled = true }) => (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Search: (p) => <Icon {...p}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></Icon>,
  Copy: (p) => <Icon {...p}><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></Icon>,
  TrendingUp: (p) => <Icon {...p}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></Icon>,
  Users: (p) => <Icon {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></Icon>,
  Target: (p) => <Icon {...p}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></Icon>,
  BarChart: (p) => <Icon {...p}><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></Icon>,
  Layers: (p) => <Icon {...p}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></Icon>,
  Megaphone: (p) => <Icon {...p}><path d="M3 11l18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></Icon>,
  FileText: (p) => <Icon {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><line x1="10" y1="9" x2="8" y2="9" /></Icon>,
  Shield: (p) => <Icon {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></Icon>,
  Plus: (p) => <Icon {...p}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></Icon>,
  Minus: (p) => <Icon {...p}><line x1="5" y1="12" x2="19" y2="12" /></Icon>,
  Zap: (p) => <Icon {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></Icon>,
  Code: (p) => <Icon {...p}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></Icon>,
  ShoppingBag: (p) => <Icon {...p}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></Icon>,
  Smartphone: (p) => <Icon {...p}><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></Icon>,
  ThumbsUp: (p) => <Icon {...p}><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" /></Icon>,
  Sparkles: (p) => <Icon {...p}><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" /></Icon>
};

// ============================================================================
// 3. DATA STORES (9 Color-Coded Services, Case Studies, Blog, Team, Reviews)
// ============================================================================
const SERVICES_DATA = [
  {
    id: 'content-marketing',
    category: 'Creative',
    title: 'Content Marketing',
    shortDesc: 'Authority-building blogs, editorial calendars, and landing copy engineered to attract and convert.',
    icon: Icons.FileText,
    image: SITE_CONFIG.images.contentEditorial,
    accent: {
      hex: '#F97316',
      from: '#F97316',
      to: '#F59E0B',
      bgSoft: '#FFF7ED',
      border: '#FED7AA',
      text: '#C2410C',
      badge: 'bg-orange-100 text-orange-700',
      gradientClass: 'from-[#EA580C] via-[#F97316] to-[#F59E0B]'
    },
    heroSub: 'TURN READERS INTO LOYAL CUSTOMERS',
    overview: 'Great content compounds over time. We research high-intent search topics, interview your subject matter experts, and craft editorial assets that position your brand as the unmistakable category leader.',
    deliverables: [
      'Quarterly Editorial Content Calendar',
      'SEO-Optimized Long-Form Blog Articles',
      'High-Converting Landing Page Copywriting',
      'Downloadable Lead Magnets & E-Books',
      'Newsletter & Social Repurposing Packs',
      'Monthly Content Attribution Reporting'
    ],
    pricing: {
      inr: [
        { name: 'Starter', price: '₹28,000', desc: 'Ideal for early-stage brands building search presence.', features: ['4 SEO Blog Posts / mo', 'Keyword Research', 'Basic Internal Linking', 'Monthly Performance Report'] },
        { name: 'Growth', price: '₹55,000', desc: 'Consistent authority engine for scaling businesses.', features: ['8 Long-Form Posts / mo', '2 Landing Page Rewrites', 'Content Distribution Kit', 'Dedicated Strategist'] },
        { name: 'Scale', price: '₹95,000', desc: 'Full-funnel editorial powerhouse.', features: ['16 Multi-Format Assets', '1 Custom Lead Magnet / mo', 'PR & Guest Post Outreach', 'Weekly Analytics Sync'] }
      ],
      usd: [
        { name: 'Starter', price: '$350', desc: 'Ideal for early-stage brands building search presence.', features: ['4 SEO Blog Posts / mo', 'Keyword Research', 'Basic Internal Linking', 'Monthly Performance Report'] },
        { name: 'Growth', price: '$680', desc: 'Consistent authority engine for scaling businesses.', features: ['8 Long-Form Posts / mo', '2 Landing Page Rewrites', 'Content Distribution Kit', 'Dedicated Strategist'] },
        { name: 'Scale', price: '$1,150', desc: 'Full-funnel editorial powerhouse.', features: ['16 Multi-Format Assets', '1 Custom Lead Magnet / mo', 'PR & Guest Post Outreach', 'Weekly Analytics Sync'] }
      ]
    },
    faqs: [
      { q: 'How long before content marketing drives leads?', a: 'Most clients notice measurable organic impressions within 60 days and compounding inbound leads between months 4 and 6.' },
      { q: 'Do you write for technical or B2B industries?', a: 'Yes. We pair dedicated niche writers with structured SME review calls so every piece reads like it was written by an insider.' }
    ]
  },
  {
    id: 'email-marketing',
    category: 'Growth',
    title: 'Email Marketing',
    shortDesc: 'Automated lifecycle flows and high-converting campaigns that maximize customer LTV.',
    icon: Icons.Mail,
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=1000&q=80',
    accent: {
      hex: '#0EA5E9',
      from: '#0EA5E9',
      to: '#2563EB',
      bgSoft: '#F0F9FF',
      border: '#BAE6FD',
      text: '#0369A1',
      badge: 'bg-sky-100 text-sky-700',
      gradientClass: 'from-[#0284C7] via-[#0EA5E9] to-[#2563EB]'
    },
    heroSub: 'OWN YOUR AUDIENCE & REPEAT REVENUE',
    overview: 'Email delivers one of the highest ROIs in digital marketing. We build automated welcome series, abandoned cart recoveries, win-back sequences, and sharp weekly newsletters that keep revenue flowing predictably.',
    deliverables: [
      'Klaviyo / Mailchimp / HubSpot Setup',
      'Automated Welcome & Onboarding Flows',
      'Abandoned Cart & Checkout Recovery',
      'Behavioral Audience Segmentation',
      'A/B Tested Subject Lines & Layouts',
      'Deliverability & Domain Warm-up Audits'
    ],
    pricing: {
      inr: [
        { name: 'Starter', price: '₹22,000', desc: 'Core newsletters and essential automation.', features: ['4 Designed Campaigns / mo', 'Welcome Flow Setup', 'Basic List Hygiene', 'Open & Click Reporting'] },
        { name: 'Growth', price: '₹45,000', desc: 'Lifecycle revenue engine for D2C & B2B.', features: ['8 Campaigns / mo', 'Full Flow Architecture', 'A/B Testing Program', 'Revenue Attribution Dashboard'] },
        { name: 'Scale', price: '₹80,000', desc: 'Enterprise retention and omnichannel CRM.', features: ['Unlimited Campaign Ops', 'SMS + Email Coordination', 'Custom HTML Templates', 'VIP Loyalty Automation'] }
      ],
      usd: [
        { name: 'Starter', price: '$275', desc: 'Core newsletters and essential automation.', features: ['4 Designed Campaigns / mo', 'Welcome Flow Setup', 'Basic List Hygiene', 'Open & Click Reporting'] },
        { name: 'Growth', price: '$550', desc: 'Lifecycle revenue engine for D2C & B2B.', features: ['8 Campaigns / mo', 'Full Flow Architecture', 'A/B Testing Program', 'Revenue Attribution Dashboard'] },
        { name: 'Scale', price: '$980', desc: 'Enterprise retention and omnichannel CRM.', features: ['Unlimited Campaign Ops', 'SMS + Email Coordination', 'Custom HTML Templates', 'VIP Loyalty Automation'] }
      ]
    },
    faqs: [
      { q: 'Which email platforms do you manage?', a: 'We are certified across Klaviyo, HubSpot, Mailchimp, ActiveCampaign, and Brevo.' },
      { q: 'How do you prevent emails from landing in spam?', a: 'We configure SPF, DKIM, and DMARC records properly, segment out unengaged subscribers, and maintain clean sending reputations.' }
    ]
  },
  {
    id: 'brand-strategy',
    category: 'Creative',
    title: 'Brand Strategy',
    shortDesc: 'Distinctive positioning, visual systems, and messaging frameworks that command premium pricing.',
    icon: Icons.Layers,
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=80',
    accent: {
      hex: '#7C3AED',
      from: '#7C3AED',
      to: '#4F46E5',
      bgSoft: '#F5F3FF',
      border: '#DDD6FE',
      text: '#6D28D9',
      badge: 'bg-violet-100 text-violet-700',
      gradientClass: 'from-[#4F46E5] via-[#7C3AED] to-[#6366F1]'
    },
    heroSub: 'STAND OUT IN CROWDED MARKETS',
    overview: 'Competing on price is a race to the bottom. We help ambitious founders clarify their unique value proposition, articulate memorable messaging, and build cohesive visual identities that customers instantly trust.',
    deliverables: [
      'Competitor & Market White-Space Audit',
      'Core Positioning & Messaging Playbook',
      'Logo System & Visual Identity Guidelines',
      'Brand Voice & Tone Documentation',
      'Pitch Deck & Sales Enablement Templates',
      'Launch Campaign Creative Direction'
    ],
    pricing: {
      inr: [
        { name: 'Starter', price: '₹35,000', desc: 'Focused identity refresh for growing teams.', features: ['Brand Audit Workshop', 'Logo & Color System', 'Typography Pairing', 'Mini Style Guide'] },
        { name: 'Growth', price: '₹65,000', desc: 'Complete positioning and visual playbook.', features: ['Market Positioning Map', 'Messaging Framework', 'Full Brand Guidelines PDF', 'Social & Deck Templates'] },
        { name: 'Scale', price: '₹1,20,000', desc: 'End-to-end rebrand and go-to-market.', features: ['Audience Interviews', 'Complete Visual System', 'Website UX Direction', 'Launch Campaign Assets'] }
      ],
      usd: [
        { name: 'Starter', price: '$420', desc: 'Focused identity refresh for growing teams.', features: ['Brand Audit Workshop', 'Logo & Color System', 'Typography Pairing', 'Mini Style Guide'] },
        { name: 'Growth', price: '$790', desc: 'Complete positioning and visual playbook.', features: ['Market Positioning Map', 'Messaging Framework', 'Full Brand Guidelines PDF', 'Social & Deck Templates'] },
        { name: 'Scale', price: '$1,450', desc: 'End-to-end rebrand and go-to-market.', features: ['Audience Interviews', 'Complete Visual System', 'Website UX Direction', 'Launch Campaign Assets'] }
      ]
    },
    faqs: [
      { q: 'Is brand strategy only for new companies?', a: 'Not at all. Established brands often partner with us before raising funding, expanding into new regions, or moving upmarket.' },
      { q: 'Do we own all source files and IP?', a: 'Yes, 100% of final vector files, design tokens, and brand documentation are transferred to you upon completion.' }
    ]
  },
  {
    id: 'social-media',
    category: 'Creative',
    title: 'Social Media',
    shortDesc: 'Scroll-stopping carousels, short-form concepts, and community management that drive organic reach.',
    icon: Icons.Megaphone,
    image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1000&q=80',
    accent: {
      hex: '#EC4899',
      from: '#EC4899',
      to: '#F43F5E',
      bgSoft: '#FDF2F8',
      border: '#FBCFE8',
      text: '#BE185D',
      badge: 'bg-pink-100 text-pink-700',
      gradientClass: 'from-[#DB2777] via-[#EC4899] to-[#F43F5E]'
    },
    heroSub: 'BUILD A COMMUNITY THAT BUYS',
    overview: 'Modern social media rewards native storytelling and consistent creative execution. We manage everything from hook scripting and design to daily scheduling, community engagement, and creator collaborations.',
    deliverables: [
      'Platform Strategy & Content Pillars',
      'Monthly Short-Form Video Scripts',
      'Custom Carousel & Static Graphic Design',
      'Daily Scheduling & Community Replies',
      'Influencer & UGC Creator Coordination',
      'Engagement & Follower Growth Analytics'
    ],
    pricing: {
      inr: [
        { name: 'Starter', price: '₹25,000', desc: 'Steady brand presence on 2 platforms.', features: ['12 Posts / mo', '4 Short-Form Edits', 'Caption Copy & Hashtags', 'Monthly Insights Call'] },
        { name: 'Growth', price: '₹48,000', desc: 'High-output creative growth engine.', features: ['20 Posts / mo', '10 Edited Videos', 'Active DM & Comment Replies', 'Creator Outreach Support'] },
        { name: 'Scale', price: '₹88,000', desc: 'Omnichannel brand media studio.', features: ['30+ Multi-Platform Posts', '16 High-Production Videos', 'Paid Social Creative Testing', 'Dedicated Account Director'] }
      ],
      usd: [
        { name: 'Starter', price: '$300', desc: 'Steady brand presence on 2 platforms.', features: ['12 Posts / mo', '4 Short-Form Edits', 'Caption Copy & Hashtags', 'Monthly Insights Call'] },
        { name: 'Growth', price: '$590', desc: 'High-output creative growth engine.', features: ['20 Posts / mo', '10 Edited Videos', 'Active DM & Comment Replies', 'Creator Outreach Support'] },
        { name: 'Scale', price: '$1,080', desc: 'Omnichannel brand media studio.', features: ['30+ Multi-Platform Posts', '16 High-Production Videos', 'Paid Social Creative Testing', 'Dedicated Account Director'] }
      ]
    },
    faqs: [
      { q: 'Do we need to film our own videos?', a: 'We provide exact shot lists and scripts that take 20 minutes to film on a phone, or we can produce motion-graphics and UGC creator videos for you.' },
      { q: 'Which platforms should our business focus on?', a: 'We typically recommend short-form visual feeds for B2C/D2C, and founder-led thought leadership for B2B SaaS and consulting firms.' }
    ]
  },
  {
    id: 'search-advertising',
    category: 'Growth',
    title: 'Search Advertising',
    shortDesc: 'ROI-obsessed Search & Shopping campaigns engineered for qualified leads and lower CPA.',
    icon: Icons.Target,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    accent: {
      hex: '#F59E0B',
      from: '#F59E0B',
      to: '#EA580C',
      bgSoft: '#FFFBEB',
      border: '#FDE68A',
      text: '#B45309',
      badge: 'bg-amber-100 text-amber-800',
      gradientClass: 'from-[#D97706] via-[#F59E0B] to-[#EA580C]'
    },
    heroSub: 'CAPTURE HIGH-INTENT BUYERS TODAY',
    overview: 'Stop wasting ad spend on broad, irrelevant clicks. We architect tightly structured search, shopping, and remarketing campaigns paired with fast conversion-tracked landing pages to scale your pipeline profitably.',
    deliverables: [
      'Full Paid Search Account Audit & Restructure',
      'High-Intent Keyword & Negative List Mining',
      'Responsive Search Ad Copywriting & Testing',
      'Server-Side Analytics & Conversion Tracking',
      'Dedicated High-Converting Landing Pages',
      'Weekly Bid Optimization & ROAS Reporting'
    ],
    pricing: {
      inr: [
        { name: 'Starter', price: '₹30,000', desc: 'Management fee for ad spend up to ₹1.5L/mo.', features: ['Search Campaign Setup', 'Conversion Tracking', 'Bi-Weekly Optimization', 'Live Looker Studio Report'] },
        { name: 'Growth', price: '₹55,000', desc: 'Full-funnel Search, Shopping & Remarketing.', features: ['Multi-Campaign Management', '1 Custom Landing Page', 'Weekly Split Testing', 'Call & Form Attribution'] },
        { name: 'Scale', price: '₹95,000', desc: 'Aggressive scaling for high-spend accounts.', features: ['Omnichannel Paid Integration', 'CRO Audit & Iteration', 'Dedicated PPC Specialist', 'Weekly Executive Review'] }
      ],
      usd: [
        { name: 'Starter', price: '$360', desc: 'Management fee for ad spend up to $2k/mo.', features: ['Search Campaign Setup', 'Conversion Tracking', 'Bi-Weekly Optimization', 'Live Looker Studio Report'] },
        { name: 'Growth', price: '$680', desc: 'Full-funnel Search, Shopping & Remarketing.', features: ['Multi-Campaign Management', '1 Custom Landing Page', 'Weekly Split Testing', 'Call & Form Attribution'] },
        { name: 'Scale', price: '$1,150', desc: 'Aggressive scaling for high-spend accounts.', features: ['Omnichannel Paid Integration', 'CRO Audit & Iteration', 'Dedicated PPC Specialist', 'Weekly Executive Review'] }
      ]
    },
    faqs: [
      { q: 'Is ad spend included in the management fee?', a: 'No, your ad spend is paid directly to the ad platform from your own billing account for complete transparency.' },
      { q: 'How quickly will leads start coming in?', a: 'Search campaigns typically begin generating qualified clicks and inquiries within 48 hours of launch.' }
    ]
  },
  {
    id: 'seo-optimization',
    category: 'Growth',
    title: 'SEO Optimization',
    shortDesc: 'Technical SEO, on-page architecture, and authority backlinks for top-page organic rankings.',
    icon: Icons.BarChart,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    accent: {
      hex: '#10B981',
      from: '#10B981',
      to: '#0D9488',
      bgSoft: '#ECFDF5',
      border: '#A7F3D0',
      text: '#047857',
      badge: 'bg-emerald-100 text-emerald-700',
      gradientClass: 'from-[#059669] via-[#10B981] to-[#0D9488]'
    },
    heroSub: 'DOMINATE ORGANIC SEARCH RANKINGS',
    overview: 'Sustainable growth starts when buyers find you organically before they ever see an ad. We fix technical crawl barriers, optimize core commercial pages, and earn reputable industry backlinks that push you to page one.',
    deliverables: [
      'Deep Technical SEO & Core Web Vitals Audit',
      'Commercial & Local Keyword Mapping',
      'On-Page Meta, Schema & Internal Link Overhaul',
      'High-Authority Digital PR Backlink Acquisition',
      'Local Business Profile Optimization',
      'Transparent Rank Tracking & Traffic Reports'
    ],
    pricing: {
      inr: [
        { name: 'Starter', price: '₹26,000', desc: 'Local & foundational SEO for growing sites.', features: ['Technical Health Fixes', '10 Target Keywords', 'Local Listing Optimization', 'Monthly Rank Report'] },
        { name: 'Growth', price: '₹52,000', desc: 'Competitive national SEO & authority building.', features: ['25 Target Keywords', '4 SEO Content Briefs / mo', 'Quality Link Outreach', 'Schema Markup Setup'] },
        { name: 'Scale', price: '₹92,000', desc: 'Enterprise organic growth program.', features: ['60+ Target Keywords', 'Full Digital PR Campaigns', 'Competitor Gap Hijacking', 'Dedicated SEO Lead'] }
      ],
      usd: [
        { name: 'Starter', price: '$320', desc: 'Local & foundational SEO for growing sites.', features: ['Technical Health Fixes', '10 Target Keywords', 'Local Listing Optimization', 'Monthly Rank Report'] },
        { name: 'Growth', price: '$640', desc: 'Competitive national SEO & authority building.', features: ['25 Target Keywords', '4 SEO Content Briefs / mo', 'Quality Link Outreach', 'Schema Markup Setup'] },
        { name: 'Scale', price: '$1,120', desc: 'Enterprise organic growth program.', features: ['60+ Target Keywords', 'Full Digital PR Campaigns', 'Competitor Gap Hijacking', 'Dedicated SEO Lead'] }
      ]
    },
    faqs: [
      { q: 'Can you guarantee #1 rankings?', a: 'No ethical agency guarantees specific positions because search algorithms evolve. We guarantee proven processes, full transparency, and consistent upward growth.' },
      { q: 'Do you handle local SEO for multi-location businesses?', a: 'Yes, we optimize local profiles, citations, and location-specific landing pages to capture high-intent regional searches.' }
    ]
  },
  {
    id: 'website-development',
    category: 'Tech',
    title: 'Website Development',
    shortDesc: 'Blazing-fast React, Next.js, and conversion-focused marketing sites built for SEO and speed.',
    icon: Icons.Code,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80',
    accent: {
      hex: '#06B6D4',
      from: '#06B6D4',
      to: '#6366F1',
      bgSoft: '#ECFEFF',
      border: '#A5F3FC',
      text: '#0E7490',
      badge: 'bg-cyan-100 text-cyan-800',
      gradientClass: 'from-[#0891B2] via-[#06B6D4] to-[#6366F1]'
    },
    heroSub: 'FAST, RESPONSIVE & CONVERSION-READY',
    overview: 'Your website is your hardest-working salesperson. We design and engineer responsive, accessible, lightning-fast web experiences with crisp UI systems, clean technical SEO, and seamless CRM integrations.',
    deliverables: ['Custom UI/UX Wireframes & Prototypes', 'Responsive React / Next.js Builds', 'Core Web Vitals Speed Optimization', 'Analytics, Pixel & Form Integrations', 'Security, SSL & Hosting Deployment', 'Post-Launch Maintenance & Support'],
    pricing: {
      inr: [
        { name: 'Starter', price: '₹45,000', desc: 'Sleek 5-page responsive business site.', features: ['Custom UI Design', 'Mobile Optimization', 'Contact Forms & SEO Basics', '1 Month Support'] },
        { name: 'Growth', price: '₹85,000', desc: 'Multi-page conversion engine with CMS.', features: ['10+ Custom Pages', 'Blog / CMS Integration', 'Speed Score 95+', 'Analytics & CRM Setup'] },
        { name: 'Scale', price: '₹1,60,000', desc: 'Custom web app & interactive brand flagship.', features: ['Bespoke Animations', 'API & Payment Integrations', 'Multi-Region SEO', 'Dedicated Engineer'] }
      ],
      usd: [
        { name: 'Starter', price: '$550', desc: 'Sleek 5-page responsive business site.', features: ['Custom UI Design', 'Mobile Optimization', 'Contact Forms & SEO Basics', '1 Month Support'] },
        { name: 'Growth', price: '$1,050', desc: 'Multi-page conversion engine with CMS.', features: ['10+ Custom Pages', 'Blog / CMS Integration', 'Speed Score 95+', 'Analytics & CRM Setup'] },
        { name: 'Scale', price: '$1,950', desc: 'Custom web app & interactive brand flagship.', features: ['Bespoke Animations', 'API & Payment Integrations', 'Multi-Region SEO', 'Dedicated Engineer'] }
      ]
    },
    faqs: [{ q: 'How long does a custom website take?', a: 'Most marketing websites launch in 3 to 5 weeks from kickoff to production deployment.' }]
  },
  {
    id: 'marketplace-management',
    category: 'Tech',
    title: 'Marketplace Management',
    shortDesc: 'E-commerce storefront optimization, A+ catalog listings, and sponsored ads scaling.',
    icon: Icons.ShoppingBag,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80',
    accent: {
      hex: '#059669',
      from: '#059669',
      to: '#84CC16',
      bgSoft: '#F0FDF4',
      border: '#BBF7D0',
      text: '#15803D',
      badge: 'bg-lime-100 text-lime-800',
      gradientClass: 'from-[#059669] via-[#10B981] to-[#65A30D]'
    },
    heroSub: 'SCALE E-COMMERCE ACROSS MARKETPLACES',
    overview: 'Win the buy box and scale product velocity. We optimize catalog titles, backend keywords, A+ visual content, and sponsored product campaigns to drive profitable GMV growth.',
    deliverables: ['Catalog SEO & Keyword Indexing', 'A+ Content & Brand Store Design', 'Sponsored Product & Brand Ad Ops', 'Inventory & Pricing Health Alerts', 'Competitor Share-of-Voice Tracking', 'Monthly Margin & ACOS Reporting'],
    pricing: {
      inr: [
        { name: 'Starter', price: '₹28,000', desc: 'Up to 30 SKUs managed end-to-end.', features: ['Catalog SEO Refresh', 'Weekly Bid Tuning', 'Health Monitoring', 'Monthly GMV Report'] },
        { name: 'Growth', price: '₹52,000', desc: 'Full A+ content & multi-marketplace ops.', features: ['Up to 100 SKUs', 'A+ Visual Layouts', 'Promotional Event Planning', 'ACOS Optimization'] },
        { name: 'Scale', price: '₹95,000', desc: 'High-volume retail & D2C brand scaling.', features: ['Unlimited SKU Strategy', 'Storefront Redesign', 'Dedicated Account Pod', 'Weekly Margin Sync'] }
      ],
      usd: [
        { name: 'Starter', price: '$340', desc: 'Up to 30 SKUs managed end-to-end.', features: ['Catalog SEO Refresh', 'Weekly Bid Tuning', 'Health Monitoring', 'Monthly GMV Report'] },
        { name: 'Growth', price: '$640', desc: 'Full A+ content & multi-marketplace ops.', features: ['Up to 100 SKUs', 'A+ Visual Layouts', 'Promotional Event Planning', 'ACOS Optimization'] },
        { name: 'Scale', price: '$1,150', desc: 'High-volume retail & D2C brand scaling.', features: ['Unlimited SKU Strategy', 'Storefront Redesign', 'Dedicated Account Pod', 'Weekly Margin Sync'] }
      ]
    },
    faqs: [{ q: 'Which marketplaces do you support?', a: 'We manage major national & global retail marketplaces along with custom D2C commerce storefronts.' }]
  },
  {
    id: 'app-development',
    category: 'Tech',
    title: 'App Development',
    shortDesc: 'Native-feel iOS and Android apps engineered for retention, speed, and smooth onboarding.',
    icon: Icons.Smartphone,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80',
    accent: {
      hex: '#8B5CF6',
      from: '#8B5CF6',
      to: '#D946EF',
      bgSoft: '#FAF5FF',
      border: '#E9D5FF',
      text: '#7E22CE',
      badge: 'bg-purple-100 text-purple-700',
      gradientClass: 'from-[#7C3AED] via-[#8B5CF6] to-[#D946EF]'
    },
    heroSub: 'MOBILE EXPERIENCES USERS LOVE DAILY',
    overview: 'From interactive MVPs to full consumer commerce apps, we prototype, build, and launch cross-platform mobile applications paired with push retention and app store optimization.',
    deliverables: ['Product Discovery & User Flows', 'iOS & Android Cross-Platform Build', 'API & Payment Gateway Integration', 'Push Notifications & Analytics SDK', 'App Store Submission Support', 'ASO & Launch Marketing Strategy'],
    pricing: {
      inr: [
        { name: 'MVP', price: '₹1,20,000', desc: 'Launch your core product rapidly.', features: ['UI/UX Prototype', 'Core Feature Build', 'Android + iOS Codebase', 'Store Deployment'] },
        { name: 'Growth', price: '₹2,40,000', desc: 'Full-featured consumer or SaaS app.', features: ['Custom API Backend', 'Push & Analytics', 'Payment Integration', '60 Days Support'] },
        { name: 'Scale', price: '₹4,20,000', desc: 'Enterprise mobile ecosystem.', features: ['Advanced Animations', 'Real-Time Sync', 'Automated QA Suite', 'Dedicated Product Team'] }
      ],
      usd: [
        { name: 'MVP', price: '$1,450', desc: 'Launch your core product rapidly.', features: ['UI/UX Prototype', 'Core Feature Build', 'Android + iOS Codebase', 'Store Deployment'] },
        { name: 'Growth', price: '$2,900', desc: 'Full-featured consumer or SaaS app.', features: ['Custom API Backend', 'Push & Analytics', 'Payment Integration', '60 Days Support'] },
        { name: 'Scale', price: '$4,950', desc: 'Enterprise mobile ecosystem.', features: ['Advanced Animations', 'Real-Time Sync', 'Automated QA Suite', 'Dedicated Product Team'] }
      ]
    },
    faqs: [{ q: 'Do you build both iOS and Android?', a: 'Yes, we build unified cross-platform apps with React Native and Flutter for faster launch and lower maintenance costs.' }]
  }
];

const CORE_SERVICES = SERVICES_DATA.slice(0, 6);
const EXTENDED_SERVICES = SERVICES_DATA.slice(6);

const CASE_STUDIES = [
  {
    client: 'FinEdge Cloud',
    tag: 'Paid Search & SEO',
    metric: '2.7x',
    metricLabel: 'Qualified Demos',
    badgeClass: 'bg-emerald-500 text-white',
    pillClass: 'bg-amber-100 text-amber-800',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80',
    summary: 'Restructured high-intent search funnels and slashed cost per lead by 34% in 120 days.'
  },
  {
    client: 'Aura Botanics',
    tag: 'Email & Editorial',
    metric: '+186%',
    metricLabel: 'Repeat Revenue',
    badgeClass: 'bg-orange-500 text-white',
    pillClass: 'bg-sky-100 text-sky-800',
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80',
    summary: 'Launched automated email flows and editorial content driving 29% of monthly sales.'
  },
  {
    client: 'Horizon Logistics',
    tag: 'Brand & Web Dev',
    metric: '4.1x',
    metricLabel: 'Organic Inquiries',
    badgeClass: 'bg-indigo-600 text-white',
    pillClass: 'bg-violet-100 text-violet-800',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80',
    summary: 'Complete positioning overhaul and speed-optimized React site across 14 regional markets.'
  }
];

const BLOG_POSTS = [
  {
    id: 'ai-search-seo-2026',
    category: 'SEO',
    badgeClass: 'bg-emerald-100 text-emerald-700',
    title: 'How Technical SEO & Structured Data Win in Modern Search',
    excerpt: 'Search results are evolving rapidly. Learn the exact schema markup, entity building, and speed benchmarks that keep brands visible.',
    author: 'Rohan Malhotra',
    role: 'Head of SEO',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    date: 'Dec 12, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80',
    content: [
      { heading: 'Why Entity Authority Beats Keyword Stuffing', text: 'Modern search engines evaluate how clearly your website demonstrates real-world expertise across interconnected topics. Organize content into crisp pillar pages supported by deep cluster articles.' },
      { heading: 'Three Non-Negotiable Technical Fixes', text: 'Start every quarter by auditing Core Web Vitals, eliminating orphan pages, and verifying that every commercial page has valid JSON-LD schema markup.' },
      { heading: 'Actionable Checklist', bullets: ['Compress hero visuals under 150 KB.', 'Ensure every URL has one clear H1 tag matching search intent.', 'Link high-authority blog articles to your core service pages.', 'Refresh top 10 posts every 6 months with updated benchmarks.'] }
    ]
  },
  {
    id: 'content-editorial-system',
    category: 'Content',
    badgeClass: 'bg-orange-100 text-orange-700',
    title: 'Building a High-Converting Editorial Calendar Without Burnout',
    excerpt: 'Stop publishing random posts. See the exact 4-week editorial blueprint that turns one flagship guide into twelve compounding touchpoints.',
    author: 'Meera Nair',
    role: 'Founder & CEO',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    date: 'Dec 09, 2026',
    readTime: '5 min read',
    image: SITE_CONFIG.images.contentEditorial,
    content: [
      { heading: 'Anchor Every Week With One Flagship Asset', text: 'Write one deep guide addressing a pressing buyer question. That single asset powers your weekly newsletter, social carousels, and outreach snippets.' },
      { heading: 'Map Topics to Funnel Stages', text: 'Balance awareness explainers with middle-funnel comparisons and bottom-funnel case studies so readers always have a natural next step.' },
      { heading: 'Your Weekly Output Matrix', bullets: ['1 SEO-optimized long-form guide (1,200+ words)', '2 visual carousel summaries', '3 crisp executive takeaway posts', '1 concise email briefing'] }
    ]
  },
  {
    id: 'paid-ads-roas-framework',
    category: 'Paid Ads',
    badgeClass: 'bg-amber-100 text-amber-800',
    title: 'The 4-Pillar Framework to Cut Wasted Ad Spend by 38%',
    excerpt: 'Most ad accounts leak budget on broad search terms and slow landing pages. Here is our step-by-step audit checklist.',
    author: 'Ananya Verma',
    role: 'Performance Director',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    date: 'Dec 05, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    content: [
      { heading: 'Audit Your Search Term Report Weekly', text: 'Even exact-match keywords pull in close variants. Reviewing actual search queries every seven days and adding negative keywords reclaims wasted spend fast.' },
      { heading: 'Match Landing Page Message to Ad Intent', text: 'Send high-intent commercial clicks to dedicated landing pages echoing the exact headline promised in your ad.' },
      { heading: 'Key Metrics That Matter', bullets: ['Cost per Qualified Lead (not just raw form fills).', 'Landing page conversion rate above 6%.', 'Offline conversion imports from your CRM.'] }
    ]
  },
  {
    id: 'short-form-social-hooks',
    category: 'Social',
    badgeClass: 'bg-pink-100 text-pink-700',
    title: 'Writing 3-Second Hooks That Drive Real Inbound Leads',
    excerpt: 'Views mean nothing without buyer intent. Discover how B2B and D2C brands turn organic social content into a steady discovery engine.',
    author: 'Kabir Sethi',
    role: 'Creative Lead',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    date: 'Nov 28, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1000&q=80',
    content: [
      { heading: 'Lead With the Outcome, Not Your Logo', text: 'Readers decide whether to scroll past within 1.8 seconds. Open directly on a relatable friction point or a surprising metric.' },
      { heading: 'Structure Every Post Like a Mini-Story', text: 'Follow the Hook → Tension → Actionable Fix → Soft CTA rhythm to spark genuine replies and warm DMs.' }
    ]
  },
  {
    id: 'brand-positioning-playbook',
    category: 'Branding',
    badgeClass: 'bg-violet-100 text-violet-700',
    title: 'Why Clear Brand Positioning Lets You Charge Premium Rates',
    excerpt: 'If prospects treat your agency or product as a commodity, your messaging is too vague. Learn how to own a sharp category position.',
    author: 'Meera Nair',
    role: 'Founder & CEO',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    date: 'Nov 19, 2026',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1000&q=80',
    content: [
      { heading: 'The Cost of Sounding Like Everyone Else', text: 'Specific positioning filters in your ideal clients while lowering price resistance from day one.' },
      { heading: 'Consistency Builds Instant Trust', text: 'Keep color tokens, typography, and proof points uniform across your website, decks, and social channels.' }
    ]
  },
  {
    id: 'email-lifecycle-automation',
    category: 'Email',
    badgeClass: 'bg-sky-100 text-sky-700',
    title: '5 Automated Email Flows Every Growing Business Needs Live',
    excerpt: 'Stop relying solely on one-off newsletter blasts. Set up evergreen lifecycle flows that nurture and convert leads automatically.',
    author: 'Ananya Verma',
    role: 'Performance Director',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    date: 'Nov 10, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=1000&q=80',
    content: [
      { heading: '1. High-Value Welcome Sequence', text: 'Subscribers are most engaged in the first 72 hours. Deliver your promised asset, share your story, and highlight a proof point.' },
      { heading: '2. Abandoned Inquiry Recovery', text: 'A polite 3-part reminder sequence featuring social proof recovers 12% to 22% of otherwise lost conversions.' }
    ]
  }
];

const INITIAL_TESTIMONIALS = [
  {
    quote: 'PulseForge Digital rebuilt our paid search and SEO architecture from the ground up. Within four months, our qualified demo bookings jumped 2.7x while our cost per lead dropped by 34%.',
    name: 'Vikram Deshmukh',
    title: 'Founder, FinEdge Cloud',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    accent: '#10B981'
  },
  {
    quote: 'Their team genuinely understands editorial positioning and creative execution. Our email automation alone now drives 29% of monthly repeat revenue with zero extra ad spend.',
    name: 'Priya Kulkarni',
    title: 'CMO, Aura Botanics',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    accent: '#F97316'
  },
  {
    quote: 'Crystal-clear weekly reporting, sharp design instincts, and zero agency fluff. Easily the most reliable growth partner we have worked with in five years.',
    name: 'Arjun Kapoor',
    title: 'Director, Horizon Logistics',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    accent: '#6366F1'
  }
];

const TEAM = [
  { name: 'Meera Nair', role: 'Founder & CEO', bio: '12+ years leading brand positioning and growth strategy for B2B & D2C challengers.', photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80', ring: '#F97316' },
  { name: 'Rohan Malhotra', role: 'Head of SEO', bio: 'Technical search architect focused on entity authority and high-intent organic pipelines.', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80', ring: '#10B981' },
  { name: 'Ananya Verma', role: 'Performance Director', bio: 'Manages ₹15Cr+ annual ad spend across Search, Shopping, and paid social funnels.', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80', ring: '#6366F1' },
  { name: 'Kabir Sethi', role: 'Creative Lead', bio: 'Directs visual identity systems, conversion landing pages, and editorial design.', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80', ring: '#EC4899' }
];

// Clean fictional geometric partner wordmarks (ZERO third-party trademarks)
const FICTIONAL_BRANDS = [
  { name: 'FINEDGE', color: '#0B7D8C', shape: 'circle' },
  { name: 'AURA BOTANICS', color: '#10B981', shape: 'diamond' },
  { name: 'HORIZON LOGISTICS', color: '#6366F1', shape: 'square' },
  { name: 'VERVE LABS', color: '#F97316', shape: 'triangle' },
  { name: 'KINETIC PAY', color: '#0EA5E9', shape: 'circle' },
  { name: 'SOLIS HEALTH', color: '#EC4899', shape: 'diamond' },
  { name: 'APEX RETAIL', color: '#F59E0B', shape: 'square' },
  { name: 'NOVA CLOUD', color: '#7C3AED', shape: 'triangle' }
];

const OPEN_ROLES = [
  { id: 'seo-strategist', title: 'Senior SEO Strategist', location: 'Noida / Hybrid', type: 'Full-Time', dept: 'Organic Growth', badge: 'bg-emerald-100 text-emerald-700', desc: 'Own technical audits, keyword roadmaps, and authority link campaigns for 8–10 client accounts.' },
  { id: 'ppc-manager', title: 'Performance Marketing Manager', location: 'Remote (India)', type: 'Full-Time', dept: 'Paid Media', badge: 'bg-amber-100 text-amber-800', desc: 'Scale Search, Shopping, and analytics conversion tracking with strict ROAS discipline.' },
  { id: 'content-writer', title: 'B2B Editorial & Copy Lead', location: 'Noida / Hybrid', type: 'Full-Time', dept: 'Editorial', badge: 'bg-orange-100 text-orange-700', desc: 'Craft high-converting landing pages, pillar blog articles, and sharp email lifecycle flows.' },
  { id: 'ui-designer', title: 'Visual & Web UI Designer', location: 'Remote (India)', type: 'Full-Time', dept: 'Creative', badge: 'bg-pink-100 text-pink-700', desc: 'Design crisp agency websites, pitch decks, social carousels, and brand identity systems.' }
];

// ============================================================================
// 5. MOTION, SCROLL PROGRESS & SMART IMAGE PRIMITIVES
// ============================================================================

const useScrollMetrics = () => {
  const [metrics, setMetrics] = useState({ y: 0, progress: 0 });
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0;
      setMetrics({ y, progress });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return metrics;
};

// Enhanced GPU-accelerated scroll reveal with blur-to-sharp & stagger support
const Reveal = ({ children, variant = 'pop', delay = 0, className = '' }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-item reveal-${variant} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Fault-tolerant SmartImage with blur-in fade + color-matched SVG fallback
const SmartImage = ({ src, alt, className = '', fallbackFrom = '#0B7D8C', fallbackTo = '#0B2545', lazy = true }) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setFailed(false);
    // Handle cached images that may finish loading before onLoad fires
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        style={{ background: `linear-gradient(135deg, ${fallbackFrom}, ${fallbackTo})` }}
      >
        <svg viewBox="0 0 120 80" className="w-1/2 h-1/2 opacity-30" fill="none">
          <circle cx="32" cy="24" r="9" fill="#F5B700" />
          <path d="M10 68 L44 36 L68 56 L88 40 L110 68 Z" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse"
          style={{ background: `linear-gradient(135deg, ${fallbackFrom}22, ${fallbackTo}33)` }}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-all duration-700 ${
          loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-sm'
        }`}
      />
    </div>
  );
};

// Animated Number Counter (Scroll-triggered incrementing count-up with tabular-nums)
const AnimatedCounter = ({ end, suffix = '', prefix = '', decimals = 0, label, accentColor = '#0B7D8C', delay = 0 }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(end);
      return;
    }
    let timeoutId = null;
    let rafId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          timeoutId = setTimeout(() => {
            const startTime = performance.now();
            const step = (now) => {
              const p = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
              const current = end * eased;
              setVal(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current));
              if (p < 1) {
                rafId = requestAnimationFrame(step);
              } else {
                setVal(end);
              }
            };
            rafId = requestAnimationFrame(step);
          }, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [end, decimals, delay]);

  const displayVal = decimals > 0 ? val.toFixed(decimals) : val;

  return (
    <Reveal variant="pop" delay={delay}>
      <div
        ref={ref}
        className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/15 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
      >
        <div className="text-3xl sm:text-4xl font-black tracking-tight tabular-nums" style={{ color: accentColor }}>
          {prefix}{displayVal}{suffix}
        </div>
        <div className="mt-1.5 text-sm font-medium text-white/80">{label}</div>
      </div>
    </Reveal>
  );
};

// Primary Brand Wordmark with Inline Geometric Logo
const BrandLogo = ({ light = true }) => (
  <div className="flex items-center gap-2.5 select-none">
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" className="shrink-0">
      <circle cx="24" cy="24" r="20" stroke="#F5B700" strokeWidth="3" strokeDasharray="34 12" />
      <circle cx="24" cy="24" r="14" stroke="#10B981" strokeWidth="3" strokeDasharray="24 10" transform="rotate(45 24 24)" />
      <circle cx="24" cy="24" r="8" fill="#0B7D8C" />
      <circle cx="24" cy="24" r="3.5" fill="#FFFFFF" />
      <circle cx="38" cy="14" r="3.2" fill="#F97316" />
    </svg>
    <div className="leading-none">
      <div className={`font-heading font-black text-base sm:text-lg tracking-wider ${light ? 'text-white' : 'text-[#0B2545]'}`}>
        {SITE_CONFIG.brandName}
      </div>
      <div className="text-[9px] sm:text-[10px] font-bold tracking-[0.26em] text-[#F5B700] mt-0.5">
        {SITE_CONFIG.brandSub}
      </div>
    </div>
  </div>
);

// Helper to render service/blog cover media using real photography
const MediaVisual = ({ item, className = 'w-full h-full object-cover' }) => (
  <SmartImage
    src={item.image}
    alt={item.title}
    fallbackFrom={item.accent?.from || '#0B7D8C'}
    fallbackTo={item.accent?.to || '#0B2545'}
    className={className}
  />
);

// Clean Logo-Free Glowing Analytics / AI Neural Laptop Mockup
const HeroLaptopShowcase = ({ scrollY = 0 }) => {
  const parallaxY = Math.min(scrollY * 0.08, 28);
  return (
    <div
      className="relative w-full max-w-[580px] mx-auto -mt-14 sm:-mt-20 md:-mt-24 z-20 select-none hero-float"
      style={{ transform: `translateY(${-parallaxY}px)` }}
    >
      <div className="transform -rotate-[5deg] transition-transform duration-500 hover:-rotate-[2deg]">
        <div className="relative bg-[#071525] rounded-t-[20px] p-2.5 sm:p-3.5 border-[3px] border-[#26415E] shadow-[0_34px_65px_rgba(7,25,46,0.48)]">
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-500" />
          {/* Custom inline SVG AI & Growth Neural Dashboard (ZERO third-party logos) */}
          <div className="relative aspect-[16/10] w-full rounded-[10px] overflow-hidden bg-gradient-to-br from-[#071B34] via-[#0B2D4E] to-[#083D4A] p-4 sm:p-5 flex flex-col justify-between">
            {/* Ambient orbs inside screen */}
            <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#06B6D4]/30 blur-2xl" />
            <div className="absolute -bottom-10 left-4 w-36 h-36 rounded-full bg-[#6366F1]/30 blur-2xl" />
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                <span className="text-[11px] font-bold text-white/90 tracking-wide">PulseForge Growth Suite</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F5B700] text-[#0B2545] text-[10px] font-black">
                +312% Pipeline
              </span>
            </div>

            {/* Central Chart & KPI Visual */}
            <div className="relative z-10 grid grid-cols-12 gap-3 items-end my-auto pt-3">
              <div className="col-span-8 bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                <div className="text-[10px] font-semibold text-cyan-200 mb-2">Monthly Organic & Paid Growth</div>
                <svg viewBox="0 0 240 80" className="w-full h-16 sm:h-20">
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 68 C40 60, 70 46, 105 42 C145 36, 180 18, 240 8 L240 80 L0 80 Z" fill="url(#areaGrad)" />
                  <path d="M0 68 C40 60, 70 46, 105 42 C145 36, 180 18, 240 8" fill="none" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="105" cy="42" r="4" fill="#F5B700" />
                  <circle cx="240" cy="8" r="5" fill="#FFFFFF" />
                </svg>
              </div>
              <div className="col-span-4 space-y-2">
                <div className="bg-[#6366F1]/25 border border-[#818CF8]/30 rounded-xl p-2.5 text-white">
                  <div className="text-[9px] text-indigo-200 uppercase font-bold">ROAS</div>
                  <div className="text-lg font-black text-[#F5B700]">4.8x</div>
                </div>
                <div className="bg-[#F97316]/25 border border-[#FB923C]/30 rounded-xl p-2.5 text-white">
                  <div className="text-[9px] text-orange-200 uppercase font-bold">CPA Drop</div>
                  <div className="text-lg font-black text-[#10B981]">-34%</div>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[10px] text-white/70 pt-2 border-t border-white/10">
              <span>SEO • Paid Ads • Editorial • Lifecycle</span>
              <span className="text-[#10B981] font-bold">Live Sync</span>
            </div>
          </div>
        </div>
        <div className="relative -mx-4 sm:-mx-7 h-3.5 sm:h-4 rounded-b-2xl bg-gradient-to-r from-[#A5B4C4] via-[#EDF2F7] to-[#8FA0B2] shadow-2xl">
          <div className="w-20 sm:w-28 h-1.5 bg-[#76879A] rounded-b-md mx-auto" />
        </div>
      </div>
    </div>
  );
};

// Reusable Subpage Banner with Customizable Gradient & Dual Circular Team Photos
const InnerBanner = ({
  eyebrow,
  outlinedTitle,
  solidTitle,
  subtitle,
  breadcrumbs = [],
  showTeamPhotos = true,
  bgGradient = 'from-[#0B2545] via-[#0B7D8C] to-[#0E7490]',
  slashColor = '#F5B700',
  scrollY = 0
}) => (
  <section className={`relative overflow-hidden bg-gradient-to-br ${bgGradient} text-white rounded-b-[2.5rem] pt-28 pb-16 sm:pt-32 sm:pb-20`}>
    {/* Morphing soft ambient blobs */}
    <div className="absolute -top-20 left-1/4 w-72 h-72 rounded-full bg-white/10 blur-3xl blob-drift pointer-events-none" />
    <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#06B6D4]/20 blur-3xl blob-drift-slow pointer-events-none" />
    {/* Bold diagonal geometric slash */}
    <div
      className="hidden sm:block absolute inset-y-0 right-[26%] w-24 md:w-32 pointer-events-none shadow-lg opacity-95"
      style={{ backgroundColor: slashColor, clipPath: 'polygon(40% 0, 100% 0, 60% 100%, 0 100%)' }}
    />

    <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-10">
      <Reveal variant="slide-right" className="max-w-2xl">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5B700] mb-3">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            {eyebrow}
          </div>
        )}
        <h1 className="font-black leading-[1.02] tracking-tight">
          {outlinedTitle && (
            <span className="block text-4xl sm:text-5xl md:text-6xl outline-text-white mb-1">
              {outlinedTitle}
            </span>
          )}
          <span className="block text-3xl sm:text-5xl md:text-6xl text-white">
            {solidTitle}
          </span>
        </h1>
        {subtitle && (
          <p className="mt-4 text-sm sm:text-base font-semibold tracking-wide text-white/90 uppercase">
            {subtitle}
          </p>
        )}
        {breadcrumbs.length > 0 && (
          <nav className="mt-6 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-white/80">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <Icons.ChevronRight className="w-3.5 h-3.5 text-[#F5B700]" />}
                {crumb.onClick ? (
                  <button onClick={crumb.onClick} className="hover:text-white transition-colors">
                    {crumb.label}
                  </button>
                ) : (
                  <span className="text-[#F5B700] font-semibold">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
      </Reveal>

      {showTeamPhotos && (
        <Reveal variant="pop" delay={140} className="relative flex items-center justify-center shrink-0">
          <div
            className="w-36 h-36 sm:w-48 sm:h-48 rounded-full overflow-hidden border-[6px] border-white shadow-2xl z-10"
            style={{ transform: `translateY(${Math.min(scrollY * 0.05, 16)}px)` }}
          >
            <SmartImage src={SITE_CONFIG.images.subpageTeam1} alt="Team collaboration" className="w-full h-full object-cover" />
          </div>
          <div
            className="w-44 h-44 sm:w-56 sm:h-56 rounded-full overflow-hidden border-[6px] border-white shadow-2xl -ml-10 mt-10"
            style={{ transform: `translateY(${-Math.min(scrollY * 0.04, 14)}px)` }}
          >
            <SmartImage src={SITE_CONFIG.images.subpageTeam2} alt="Agency strategy meeting" className="w-full h-full object-cover" />
          </div>
        </Reveal>
      )}
    </div>
  </section>
);

// ============================================================================
// 6. MAIN APP COMPONENT
// ============================================================================
export default function App() {
  const { y: scrollY, progress: scrollProgress } = useScrollMetrics();
  const scrolled = scrollY > 40;

  const [route, setRoute] = useState({ page: 'home', param: null });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  // Consultation modal
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultService, setConsultService] = useState('Content Marketing');
  const [consultSubmitted, setConsultSubmitted] = useState(false);
  const [consultForm, setConsultForm] = useState({ name: '', email: '', phone: '', budget: '₹50k – ₹1L / mo', goals: '' });

  // Newsletter footer state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);

  // Live submitted feedback reviews list
  const [reviews, setReviews] = useState(INITIAL_TESTIMONIALS);

  // Floating Chat Widget state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { from: 'bot', text: `Hi there! Welcome to ${SITE_CONFIG.fullName}. How can we help grow your business today?` }
  ]);

  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const navigate = (page, param = null) => {
    setRoute({ page, param });
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openConsultation = (serviceName = 'Content Marketing') => {
    setConsultService(serviceName);
    setConsultSubmitted(false);
    setConsultOpen(true);
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@') || !newsletterEmail.includes('.')) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
    setTimeout(() => setNewsletterStatus(null), 5000);
  };

  const sendChatMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setChatMessages((prev) => [...prev, { from: 'user', text: trimmed }]);
    setChatInput('');

    let reply = 'Thanks for reaching out! One of our strategists will follow up shortly. Would you like to book a quick consultation call?';
    const lower = trimmed.toLowerCase();
    if (lower.includes('service')) reply = 'We specialize in Content Marketing, Email Marketing, Brand Strategy, Social Media, Search Advertising, SEO, Web Dev, Marketplaces, and Mobile Apps.';
    else if (lower.includes('pricing') || lower.includes('cost')) reply = 'Our monthly growth retainers start from ₹22,000/mo ($275/mo). Click "GET CONSULTATION" for a tailored proposal!';
    else if (lower.includes('call') || lower.includes('book')) reply = 'Awesome! Click "GET CONSULTATION" in the top bar to pick your service and share your goals.';
    else if (lower.includes('whatsapp')) reply = `Message our team directly on WhatsApp at ${SITE_CONFIG.phones[0]} for an instant response.`;

    setTimeout(() => {
      setChatMessages((prev) => [...prev, { from: 'bot', text: reply }]);
    }, 450);
  };

  // Circular scroll ring calculations
  const ringRadius = 21;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (scrollProgress / 100) * ringCirc;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0D1B2A] font-sans antialiased overflow-x-hidden">
      {/* Global Typography, Smooth Animations, Sheen Buttons & Reduced-Motion Guard */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Inter:wght@400;500;600;700&family=Montserrat:wght@700;800;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, h4, .font-heading { font-family: 'Montserrat', sans-serif; }
        .font-script { font-family: 'Caveat', cursive; }
        .outline-text-white {
          color: transparent;
          -webkit-text-stroke: 2px #FFFFFF;
        }
        @media (max-width: 640px) {
          .outline-text-white { -webkit-text-stroke: 1.5px #FFFFFF; }
        }

        /* Enhanced GPU-Accelerated Reveal System (with blur-to-sharp) */
        .reveal-item {
          opacity: 0;
          will-change: transform, opacity, filter;
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.72s cubic-bezier(0.22, 1, 0.36, 1),
                      filter 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal-pop { transform: translateY(34px) scale(0.93); filter: blur(4px); }
        .reveal-fade-up { transform: translateY(26px); filter: blur(3px); }
        .reveal-slide-left { transform: translateX(38px); filter: blur(3px); }
        .reveal-slide-right { transform: translateX(-38px); filter: blur(3px); }
        .reveal-zoom-in { transform: scale(0.88); filter: blur(5px); }
        .reveal-flip-up { transform: perspective(800px) rotateX(14deg) translateY(24px); }
        .reveal-item.is-visible {
          opacity: 1;
          filter: blur(0);
          transform: translate3d(0, 0, 0) scale(1) rotateX(0);
        }

        /* Route page transition */
        @keyframes pageGlide {
          0% { opacity: 0; transform: translateY(14px) scale(0.992); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .page-enter { animation: pageGlide 0.48s cubic-bezier(0.22, 1, 0.36, 1) both; }

        /* Hero animations */
        @keyframes heroEnterUp {
          0% { opacity: 0; transform: translateY(28px) scale(0.96); filter: blur(6px); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        .hero-enter-1 { animation: heroEnterUp 0.72s cubic-bezier(0.22, 1, 0.36, 1) 0.04s both; }
        .hero-enter-2 { animation: heroEnterUp 0.78s cubic-bezier(0.22, 1, 0.36, 1) 0.16s both; }
        .hero-enter-3 { animation: heroEnterUp 0.78s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both; }

        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .hero-float { animation: heroFloat 5.5s ease-in-out infinite; }

        @keyframes blobDrift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(24px, -18px) scale(1.08); }
        }
        .blob-drift { animation: blobDrift 11s ease-in-out infinite; }
        .blob-drift-slow { animation: blobDrift 15s ease-in-out infinite reverse; }

        /* Infinite Marquee */
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeScroll 26s linear infinite;
        }
        .marquee-wrap:hover .marquee-track { animation-play-state: paused; }

        /* Button Diagonal Sheen Shimmer */
        .btn-sheen {
          position: relative;
          overflow: hidden;
        }
        .btn-sheen::after {
          content: '';
          position: absolute;
          top: 0;
          left: -75%;
          width: 50%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent);
          transform: skewX(-22deg);
          transition: left 0.65s ease;
        }
        .btn-sheen:hover::after { left: 135%; }

        @keyframes modalPop {
          0% { opacity: 0; transform: scale(0.92) translateY(18px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .modal-pop { animation: modalPop 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

        @keyframes chatBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        .chat-bob { animation: chatBob 3.2s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .reveal-item, .hero-float, .blob-drift, .blob-drift-slow, .chat-bob, .marquee-track, .hero-enter-1, .hero-enter-2, .hero-enter-3, .page-enter {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            filter: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* ====================================================================
          STICKY FROSTED NAVBAR + MULTI-COLOR SCROLL PROGRESS BAR
         ==================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B2545]/92 backdrop-blur-lg shadow-xl border-b border-white/10 py-3'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div
          className="absolute top-0 left-0 h-[3.5px] bg-gradient-to-r from-[#0B7D8C] via-[#0EA5E9] via-[#6366F1] via-[#F97316] to-[#F5B700] shadow-[0_0_12px_rgba(249,115,22,0.55)]"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <button onClick={() => navigate('home')} className="focus:outline-none">
            <BrandLogo light />
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-white">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`relative py-1 transition-colors hover:text-[#F5B700] ${
                  route.page === item.id ? 'text-[#F5B700]' : 'text-white'
                }`}
              >
                {item.label}
                {route.page === item.id && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#F5B700]" />
                )}
              </button>
            ))}

            {/* Color-Coded Services Mega-Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => navigate('services')}
                className={`inline-flex items-center gap-1 py-1 transition-colors hover:text-[#F5B700] ${
                  route.page === 'services' || route.page === 'service-detail' ? 'text-[#F5B700]' : 'text-white'
                }`}
              >
                Services
                <Icons.ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute -left-24 top-full pt-3 w-[520px] modal-pop">
                  <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-3 overflow-hidden">
                    <button
                      onClick={() => navigate('services')}
                      className="w-full text-left px-3 py-2.5 mb-2 rounded-xl text-sm font-extrabold text-[#0B2545] bg-gradient-to-r from-[#F0FDFA] to-[#EEF2FF] hover:from-[#CCFBF1] hover:to-[#E0E7FF] flex items-center justify-between transition-colors"
                    >
                      All 9 Services & Capabilities <Icons.ArrowRight className="w-4 h-4 text-[#0B7D8C]" />
                    </button>
                    <div className="grid grid-cols-2 gap-1">
                      {SERVICES_DATA.map((svc) => (
                        <button
                          key={svc.id}
                          onClick={() => navigate('service-detail', svc.id)}
                          className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#0D1B2A] hover:bg-slate-50 transition-colors flex items-center gap-2.5"
                        >
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm"
                            style={{ background: `linear-gradient(135deg, ${svc.accent.from}, ${svc.accent.to})` }}
                          >
                            <svc.icon className="w-3.5 h-3.5" />
                          </span>
                          <span>{svc.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => navigate('blog')}
              className={`relative py-1 transition-colors hover:text-[#F5B700] ${
                route.page === 'blog' || route.page === 'blog-detail' ? 'text-[#F5B700]' : 'text-white'
              }`}
            >
              Blog
              {(route.page === 'blog' || route.page === 'blog-detail') && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#F5B700]" />
              )}
            </button>
            <button
              onClick={() => navigate('contact')}
              className={`relative py-1 transition-colors hover:text-[#F5B700] ${
                route.page === 'contact' ? 'text-[#F5B700]' : 'text-white'
              }`}
            >
              Contact Us
              {route.page === 'contact' && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#F5B700]" />
              )}
            </button>
          </nav>

          <div className="hidden lg:block">
            <button
              onClick={() => openConsultation()}
              className="btn-sheen px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-white text-xs font-extrabold tracking-wider shadow-lg shadow-orange-500/25 hover:-translate-y-0.5 transition-all"
            >
              GET CONSULTATION
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <Icons.X className="w-6 h-6" /> : <Icons.Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B2545] border-t border-white/10 px-6 py-5 space-y-3 shadow-2xl modal-pop">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'services', label: 'Services' },
              { id: 'blog', label: 'Blog' },
              { id: 'contact', label: 'Contact Us' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`block w-full text-left py-2 text-base font-semibold ${
                  route.page === item.id ? 'text-[#F5B700]' : 'text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openConsultation();
              }}
              className="btn-sheen mt-3 w-full py-3 rounded-xl bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-white font-bold text-sm"
            >
              GET CONSULTATION
            </button>
          </div>
        )}
      </header>

      {/* ====================================================================
          PAGE ROUTER (Animated Transition Wrapper)
         ==================================================================== */}
      <main key={`${route.page}-${route.param || ''}`} className="flex-1 page-enter">
        {route.page === 'home' && <HomePage navigate={navigate} openConsultation={openConsultation} reviews={reviews} scrollY={scrollY} />}
        {route.page === 'about' && <AboutPage navigate={navigate} openConsultation={openConsultation} scrollY={scrollY} />}
        {route.page === 'services' && <ServicesOverviewPage navigate={navigate} openConsultation={openConsultation} scrollY={scrollY} />}
        {route.page === 'service-detail' && <ServiceDetailPage serviceId={route.param} navigate={navigate} openConsultation={openConsultation} scrollY={scrollY} />}
        {route.page === 'blog' && <BlogListingPage navigate={navigate} scrollY={scrollY} />}
        {route.page === 'blog-detail' && <BlogDetailPage postId={route.param} navigate={navigate} showToast={showToast} scrollY={scrollY} />}
        {route.page === 'contact' && <ContactPage navigate={navigate} scrollY={scrollY} />}
        {route.page === 'careers' && <CareersPage navigate={navigate} showToast={showToast} scrollY={scrollY} />}
        {route.page === 'feedback' && (
          <FeedbackPage
            navigate={navigate}
            reviews={reviews}
            onAddReview={(newRev) => setReviews((prev) => [newRev, ...prev])}
            scrollY={scrollY}
          />
        )}
        {(route.page === 'refund' || route.page === 'privacy' || route.page === 'terms') && (
          <LegalPage type={route.page} navigate={navigate} scrollY={scrollY} />
        )}
      </main>

      {/* ====================================================================
          MIDNIGHT NAVY NEWSLETTER & FOOTER
         ==================================================================== */}
      <footer className="relative bg-[#0B2545] text-white overflow-hidden">
        {/* Colored radial ambient glows */}
        <div className="absolute -top-24 left-10 w-80 h-80 rounded-full bg-[#0EA5E9]/15 blur-3xl pointer-events-none" />
        <div className="absolute top-12 right-10 w-80 h-80 rounded-full bg-[#7C3AED]/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
          <Reveal variant="pop">
            <div className="grid lg:grid-cols-12 gap-8 pb-14 border-b border-white/15 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#10B981] mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  Our Newsletter
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                  Discover how we can help your business grow
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-sm text-white/80 mb-4 max-w-md">
                  Great things happen when we collaborate! Get weekly growth frameworks, SEO teardowns, and ad benchmarks.
                </p>
                <form onSubmit={handleNewsletter} className="relative max-w-lg">
                  <div className="flex items-center bg-white rounded-full p-1.5 pl-4 shadow-xl">
                    <Icons.Mail className="w-5 h-5 text-[#F97316] shrink-0 mr-2.5" />
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterStatus) setNewsletterStatus(null);
                      }}
                      placeholder="Enter your email..."
                      className="w-full bg-transparent text-sm text-[#0D1B2A] placeholder:text-slate-400 focus:outline-none py-2"
                    />
                    <button
                      type="submit"
                      className="btn-sheen shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#0B7D8C] to-[#0EA5E9] text-white text-xs font-bold tracking-wider transition-all group"
                    >
                      SUBSCRIBE <Icons.ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                  {newsletterStatus === 'error' && (
                    <p className="text-xs text-[#F5B700] mt-2 pl-4">Please enter a valid email address.</p>
                  )}
                  {newsletterStatus === 'success' && (
                    <p className="text-xs text-[#10B981] font-semibold mt-2 pl-4 flex items-center gap-1.5">
                      <Icons.CheckCircle className="w-4 h-4" /> Subscribed! Welcome to the growth briefing.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">
            <Reveal variant="fade-up" delay={0}>
              <button onClick={() => navigate('home')} className="mb-5">
                <BrandLogo light />
              </button>
              <p className="text-sm text-white/70 leading-relaxed mb-6">
                Performance-driven digital marketing, editorial strategy, and conversion architecture built for ambitious brands.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-white/85">
                <a href={SITE_CONFIG.socials.facebook} target="_blank" rel="noreferrer" className="hover:text-[#0EA5E9] transition-colors">Facebook</a>
                <a href={SITE_CONFIG.socials.whatsapp} target="_blank" rel="noreferrer" className="hover:text-[#10B981] transition-colors">WhatsApp</a>
                <a href={SITE_CONFIG.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-[#EC4899] transition-colors">Instagram</a>
              </div>
            </Reveal>

            <Reveal variant="fade-up" delay={80}>
              <h3 className="text-xs font-bold tracking-widest uppercase text-[#F5B700] mb-4">Contact Us</h3>
              <div className="space-y-1 text-base font-extrabold">
                {SITE_CONFIG.phones.map((p) => (
                  <a key={p} href={`tel:${p}`} className="block hover:text-[#10B981] transition-colors">{p}</a>
                ))}
              </div>
              <a href={`mailto:${SITE_CONFIG.email}`} className="block text-sm text-white/80 hover:text-[#0EA5E9] mt-2">{SITE_CONFIG.email}</a>
              <h3 className="text-xs font-bold tracking-widest uppercase text-[#F5B700] mt-7 mb-3">Office Address</h3>
              <p className="text-sm text-white/75 leading-relaxed">{SITE_CONFIG.address}</p>
            </Reveal>

            <Reveal variant="fade-up" delay={160}>
              <h3 className="text-xs font-bold tracking-widest uppercase text-[#F5B700] mb-4">About Company</h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  { label: 'About Us', page: 'about' },
                  { label: 'Careers', page: 'careers' },
                  { label: 'Feedback', page: 'feedback' },
                  { label: 'Contact Us', page: 'contact' },
                  { label: 'Refund Policy', page: 'refund' }
                ].map((link) => (
                  <li key={link.label}>
                    <button onClick={() => navigate(link.page)} className="hover:text-[#10B981] transition-colors">{link.label}</button>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="fade-up" delay={240}>
              <h3 className="text-xs font-bold tracking-widest uppercase text-[#F5B700] mb-4">Our Services</h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                {CORE_SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <button onClick={() => navigate('service-detail', svc.id)} className="flex items-center gap-2 hover:text-white transition-colors">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: svc.accent.hex }} />
                      {svc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="relative overflow-hidden border-t border-white/15">
          <div className="absolute inset-0">
            <SmartImage src={SITE_CONFIG.images.footerStrip} alt="Workspace desk" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#07192E]/88" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
            <p>Copyright © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.fullName}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button onClick={() => navigate('privacy')} className="hover:text-white transition-colors">Privacy & Cookie Policy</button>
              <button onClick={() => navigate('terms')} className="hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          FLOATING WIDGETS (Circular Scroll Ring + Chat Launcher)
         ==================================================================== */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {scrolled && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="relative w-12 h-12 rounded-full bg-[#0B2545] text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Scroll to top"
          >
            <svg className="absolute inset-0 w-12 h-12 -rotate-90" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r={ringRadius} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="3" />
              <circle
                cx="24"
                cy="24"
                r={ringRadius}
                fill="none"
                stroke="#10B981"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={ringCirc}
                strokeDashoffset={ringOffset}
              />
            </svg>
            <Icons.ArrowUp className="w-4 h-4 relative z-10" />
          </button>
        )}

        {chatOpen && (
          <div className="w-[320px] sm:w-[350px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden mb-1 modal-pop">
            <div className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white px-4 py-3.5 flex items-center justify-between">
              <div>
                <div className="font-bold text-sm">{SITE_CONFIG.fullName}</div>
                <div className="text-[11px] text-white/85 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" /> Typically replies in minutes
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="p-1 hover:bg-white/15 rounded-lg">
                <Icons.X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-64 overflow-y-auto p-4 space-y-3 bg-[#EEF2FF]/60">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${msg.from === 'user' ? 'bg-[#6366F1] text-white rounded-br-sm' : 'bg-white text-[#0D1B2A] shadow-sm rounded-bl-sm'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Services', 'Pricing', 'Book a Call', 'WhatsApp'].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => sendChatMessage(chip)}
                    className="px-2.5 py-1 rounded-full bg-white border border-[#6366F1]/30 text-[#4F46E5] text-[11px] font-semibold hover:bg-[#6366F1] hover:text-white transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage(chatInput);
              }}
              className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 text-xs px-3 py-2 rounded-full bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40"
              />
              <button type="submit" className="w-8 h-8 rounded-full bg-[#6366F1] text-white flex items-center justify-center shrink-0 hover:opacity-90">
                <Icons.Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        <div className="flex items-center gap-2.5 chat-bob">
          {!chatOpen && (
            <button
              onClick={() => setChatOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0B2545] text-xs font-bold shadow-lg border border-slate-100"
            >
              Chat with us <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            </button>
          )}
          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="p-3.5 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
            aria-label="Toggle live chat"
          >
            {chatOpen ? <Icons.X className="w-6 h-6" /> : <Icons.MessageCircle className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ====================================================================
          GLOBAL CONSULTATION MODAL
         ==================================================================== */}
      {consultOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07192E]/70 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden modal-pop">
            <div className="bg-gradient-to-r from-[#0B2545] via-[#0B7D8C] to-[#0EA5E9] text-white px-6 py-5 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-[#F5B700] uppercase tracking-wider">Free Strategy Call</div>
                <h3 className="text-xl font-extrabold mt-0.5">Get a Tailored Growth Plan</h3>
              </div>
              <button onClick={() => setConsultOpen(false)} className="p-2 rounded-lg hover:bg-white/15">
                <Icons.X className="w-5 h-5" />
              </button>
            </div>

            {consultSubmitted ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <Icons.CheckCircle className="w-9 h-9" />
                </div>
                <h4 className="text-2xl font-extrabold text-[#0B2545]">Request Received!</h4>
                <p className="mt-2 text-sm text-[#4E6275]">
                  Thank you, <strong>{consultForm.name}</strong>. Our strategy lead will reach out regarding <strong>{consultService}</strong> within 24 business hours.
                </p>
                <button
                  onClick={() => setConsultOpen(false)}
                  className="mt-6 px-6 py-3 rounded-xl bg-[#0B7D8C] text-white font-bold text-sm hover:bg-[#0B2545] transition-colors"
                >
                  Back to Website
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConsultSubmitted(true);
                }}
                className="p-6 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B2545] mb-1">Full Name *</label>
                    <input required type="text" value={consultForm.name} onChange={(e) => setConsultForm({ ...consultForm, name: e.target.value })} placeholder="Aarav Sharma" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0B2545] mb-1">Phone Number *</label>
                    <input required type="tel" value={consultForm.phone} onChange={(e) => setConsultForm({ ...consultForm, phone: e.target.value })} placeholder="+91 99533 66767" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2545] mb-1">Work Email *</label>
                  <input required type="email" value={consultForm.email} onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })} placeholder="you@company.com" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B2545] mb-1">Service Needed</label>
                    <select value={consultService} onChange={(e) => setConsultService(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]">
                      {SERVICES_DATA.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0B2545] mb-1">Monthly Budget</label>
                    <select value={consultForm.budget} onChange={(e) => setConsultForm({ ...consultForm, budget: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]">
                      <option>Under ₹50k / mo</option>
                      <option>₹50k – ₹1L / mo</option>
                      <option>₹1L – ₹3L / mo</option>
                      <option>₹3L+ / mo</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2545] mb-1">Project Goals</label>
                  <textarea rows="3" value={consultForm.goals} onChange={(e) => setConsultForm({ ...consultForm, goals: e.target.value })} placeholder="Tell us about your target growth metrics or challenges..." className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]" />
                </div>
                <button type="submit" className="btn-sheen w-full py-3.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#0B7D8C] text-white font-bold text-sm shadow-lg">
                  Request Free Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#0B2545] text-white text-xs font-bold shadow-2xl flex items-center gap-2 modal-pop">
          <Icons.Check className="w-4 h-4 text-[#10B981]" /> {toast}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. PAGE COMPONENTS
// ============================================================================

function HomePage({ navigate, openConsultation, reviews, scrollY }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % reviews.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [reviews.length, paused]);

  return (
    <>
      {/* Hero Banner: Deep Teal -> Ocean Cyan -> Midnight Accent */}
      <section className="relative bg-gradient-to-br from-[#0B7D8C] via-[#0E7490] to-[#0B2545] pt-28 sm:pt-32 pb-24 sm:pb-28 overflow-hidden">
        <div className="absolute -top-20 -left-16 w-96 h-96 rounded-full bg-[#06B6D4]/25 blur-3xl blob-drift pointer-events-none" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-[#6366F1]/25 blur-3xl blob-drift-slow pointer-events-none" />
        <div className="absolute bottom-8 left-1/3 w-72 h-72 rounded-full bg-[#F5B700]/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-bold text-[#F5B700] mb-6 hero-enter-1">
            <Icons.Sparkles className="w-3.5 h-3.5" /> Performance & Brand Growth Studio
          </div>
          <h1 className="font-black uppercase leading-[0.88] tracking-tight select-none">
            <span className="block text-[3.3rem] sm:text-[5.8rem] md:text-[7.5rem] lg:text-[8.8rem] outline-text-white hero-enter-1">
              DIGITAL
            </span>
            <span className="relative inline-block text-[3.1rem] sm:text-[5.6rem] md:text-[7.4rem] lg:text-[8.6rem] text-white hero-enter-2">
              MARKETING
              <span className="font-script normal-case font-bold text-[#F5B700] text-5xl sm:text-7xl md:text-8xl lg:text-9xl absolute -bottom-3 sm:-bottom-5 right-0 sm:right-2 rotate-[-6deg] drop-shadow-md pointer-events-none">
                Solution
              </span>
            </span>
          </h1>

          <div className="mt-10 sm:mt-12 max-w-xl mx-auto relative z-30 hero-enter-3">
            <p className="text-base sm:text-lg font-bold text-white/95 leading-snug">
              {SITE_CONFIG.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <button
                onClick={() => openConsultation()}
                className="btn-sheen px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-white text-sm font-extrabold shadow-xl shadow-orange-500/30 hover:-translate-y-0.5 transition-all"
              >
                Get Free Consultation
              </button>
              <button
                onClick={() => navigate('services')}
                className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white text-white hover:text-[#0B2545] border border-white/40 text-sm font-bold backdrop-blur-sm transition-all"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tilted Logo-Free Analytics Laptop */}
      <div className="relative bg-white px-5 pb-12">
        <HeroLaptopShowcase scrollY={scrollY} />
      </div>

      {/* Infinite Fictional Geometric Partner Marquee */}
      <section className="py-6 border-y border-slate-100 bg-[#F0FDFA]/80 marquee-wrap overflow-hidden">
        <div className="marquee-track">
          {[...FICTIONAL_BRANDS, ...FICTIONAL_BRANDS].map((brand, idx) => (
            <div key={idx} className="mx-9 flex items-center gap-2.5 select-none opacity-75 hover:opacity-100 transition-opacity">
              <span className="w-3 h-3 rounded-sm rotate-45 shrink-0" style={{ backgroundColor: brand.color }} />
              <span className="text-sm font-black tracking-[0.2em]" style={{ color: '#0B2545' }}>
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are (Pure White Surface) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="slide-right" className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F97316] mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />
              Who We Are
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] leading-tight">
              Empowering Brands to Thrive in Online Markets
            </h2>
            <p className="mt-4 text-[#4E6275] leading-relaxed">
              We are a multidisciplinary team of performance marketers, SEO architects, editorial writers, and product designers who measure success strictly by pipeline growth, revenue lift, and customer retention.
            </p>
            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              {[
                { icon: Icons.TrendingUp, color: '#10B981', bg: '#ECFDF5', title: 'ROI-First Execution', desc: 'Every rupee tracked back to revenue.' },
                { icon: Icons.Zap, color: '#F97316', bg: '#FFF7ED', title: 'Fast Turnarounds', desc: 'Agile weekly sprints & live dashboards.' },
                { icon: Icons.Users, color: '#6366F1', bg: '#EEF2FF', title: 'Dedicated Pod', desc: 'Direct access to senior specialists.' },
                { icon: Icons.Shield, color: '#0EA5E9', bg: '#F0F9FF', title: 'Transparent Reports', desc: 'Clear numbers, zero agency fluff.' }
              ].map((item, idx) => (
                <Reveal key={item.title} variant="pop" delay={idx * 70}>
                  <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 hover:shadow-md transition-all" style={{ backgroundColor: item.bg }}>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-white" style={{ backgroundColor: item.color }}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-[#0B2545]">{item.title}</div>
                      <div className="text-xs text-[#4E6275] mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <button
              onClick={() => navigate('about')}
              className="btn-sheen mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B2545] hover:bg-[#0B7D8C] text-white text-sm font-bold transition-colors group"
            >
              More About Us <Icons.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Reveal>

          <Reveal variant="zoom-in" delay={120} className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <SmartImage src={SITE_CONFIG.images.whoWeAre} alt="Marketing team collaborating" className="w-full h-[360px] sm:h-[420px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div className="text-white">
                  <div className="text-xs font-bold text-[#10B981] uppercase tracking-wider">Avg. Client Growth</div>
                  <div className="text-2xl sm:text-3xl font-black">+214% YoY Pipeline</div>
                </div>
                <div className="px-4 py-2 rounded-xl bg-[#F5B700] text-[#0B2545] font-extrabold text-xs shadow-lg">
                  4.8/5 Rated
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6 Color-Coded Core Services (Warm Soft Cream Surface #FFF8F1) */}
      <section className="py-20 bg-[#FFF8F1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal variant="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F97316] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                Core Services
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545]">
                Full-Funnel Digital Growth
              </h2>
            </div>
            <button onClick={() => navigate('services')} className="text-sm font-bold text-[#0B7D8C] hover:text-[#0B2545] inline-flex items-center gap-1.5 group">
              View All 9 Services <Icons.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {CORE_SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} variant="pop" delay={(idx % 3) * 85}>
                <div
                  onClick={() => navigate('service-detail', svc.id)}
                  className="group cursor-pointer rounded-2xl bg-white border border-slate-200/80 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full"
                >
                  <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${svc.accent.from}, ${svc.accent.to})` }} />
                  <div className="relative h-48 overflow-hidden">
                    <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                      <MediaVisual item={svc} />
                    </div>
                    <div
                      className="w-11 h-11 rounded-xl text-white shadow-lg flex items-center justify-center absolute bottom-3 left-4"
                      style={{ background: `linear-gradient(135deg, ${svc.accent.from}, ${svc.accent.to})` }}
                    >
                      <svc.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-extrabold text-[#0B2545] group-hover:text-[#0B7D8C] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4E6275] leading-relaxed flex-1">
                      {svc.shortDesc}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold transition-colors" style={{ color: svc.accent.text }}>
                      Explore Service <Icons.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 3 Extended Capabilities Row */}
          <div className="mt-14 pt-12 border-t border-orange-200/60">
            <h3 className="text-lg font-extrabold text-[#0B2545] mb-6 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6366F1]" /> Extended Tech & Commerce Capabilities
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {EXTENDED_SERVICES.map((svc, idx) => (
                <Reveal key={svc.id} variant="fade-up" delay={idx * 80}>
                  <button
                    onClick={() => navigate('service-detail', svc.id)}
                    className="w-full text-left p-5 rounded-2xl bg-white border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all flex items-start gap-4 group"
                  >
                    <div
                      className="w-11 h-11 rounded-xl text-white flex items-center justify-center shrink-0 shadow-md"
                      style={{ background: `linear-gradient(135deg, ${svc.accent.from}, ${svc.accent.to})` }}
                    >
                      <svc.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-extrabold text-base text-[#0B2545] group-hover:text-[#6366F1] transition-colors">{svc.title}</div>
                      <div className="text-xs text-[#4E6275] mt-1 leading-relaxed">{svc.shortDesc}</div>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Navy Animated Stats Band */}
      <section className="py-16 bg-gradient-to-r from-[#0B2545] via-[#133A63] to-[#0B2545] relative overflow-hidden">
        <div className="absolute -left-10 top-0 w-64 h-64 rounded-full bg-[#10B981]/15 blur-3xl pointer-events-none" />
        <div className="absolute -right-10 bottom-0 w-64 h-64 rounded-full bg-[#F5B700]/15 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE_CONFIG.stats.map((stat, idx) => (
            <AnimatedCounter
              key={stat.label}
              end={stat.end}
              prefix={stat.prefix}
              suffix={stat.suffix}
              decimals={stat.decimals}
              label={stat.label}
              accentColor={stat.accentColor}
              delay={idx * 90}
            />
          ))}
        </div>
      </section>

      {/* Case Studies Showcase (Cool Indigo Tint #EEF2FF) */}
      <section className="py-20 bg-[#EEF2FF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#6366F1] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#6366F1]" />
              Proven Outcomes
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545]">
              Measurable Growth Across Industries
            </h2>
            <p className="mt-3 text-sm text-[#4E6275]">
              Real revenue impact driven by tightly aligned strategy, creative execution, and conversion tracking.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-7">
            {CASE_STUDIES.map((cs, idx) => (
              <Reveal key={cs.client} variant="pop" delay={idx * 90}>
                <div className="group bg-white rounded-3xl overflow-hidden shadow-md border border-indigo-100 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col">
                  <div className="relative h-52 overflow-hidden">
                    <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                      <SmartImage src={cs.image} alt={cs.client} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/80 via-[#0B2545]/20 to-transparent" />
                    <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold shadow-sm ${cs.pillClass}`}>
                      {cs.tag}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                      <div>
                        <div className="text-lg font-extrabold">{cs.client}</div>
                      </div>
                      <div className={`px-3 py-1.5 rounded-xl text-right shadow-lg ${cs.badgeClass}`}>
                        <div className="text-xl font-black leading-none">{cs.metric}</div>
                        <div className="text-[9px] font-bold uppercase tracking-wider opacity-90">{cs.metricLabel}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <p className="text-sm text-[#4E6275] leading-relaxed">{cs.summary}</p>
                    <button
                      onClick={() => openConsultation()}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#6366F1] hover:text-[#0B2545] transition-colors group"
                    >
                      Replicate This Strategy <Icons.ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Testimonial Carousel (Soft Teal Surface #F0FDFA) */}
      <section className="py-20 bg-[#F0FDFA]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal variant="fade-up" className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B7D8C] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              Client Stories
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545]">
              Trusted by High-Growth Founders
            </h2>
          </Reveal>

          {reviews.length > 0 && (() => {
            const safeIdx = activeTestimonial % reviews.length;
            const current = reviews[safeIdx];
            return (
              <Reveal variant="zoom-in">
                <div
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                  className="relative bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-teal-100"
                >
                  <div className="h-1.5 w-24 rounded-full mb-6" style={{ backgroundColor: current.accent || '#10B981' }} />
                  <div className="flex gap-1 text-[#F5B700] mb-5">
                    {[...Array(current.rating || 5)].map((_, i) => (
                      <Icons.Star key={i} className="w-5 h-5" />
                    ))}
                  </div>
                  <p className="text-lg sm:text-xl font-medium text-[#0B2545] leading-relaxed">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={current.avatar}
                        alt={current.name}
                        className="w-12 h-12 rounded-full object-cover border-2"
                        style={{ borderColor: current.accent || '#10B981' }}
                      />
                      <div>
                        <div className="font-extrabold text-sm text-[#0B2545]">{current.name}</div>
                        <div className="text-xs text-[#4E6275]">{current.title}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveTestimonial((prev) => (prev - 1 + reviews.length) % reviews.length)}
                        className="w-10 h-10 rounded-full border border-slate-200 hover:bg-[#0B2545] hover:text-white flex items-center justify-center transition-colors"
                        aria-label="Previous testimonial"
                      >
                        <Icons.ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setActiveTestimonial((prev) => (prev + 1) % reviews.length)}
                        className="w-10 h-10 rounded-full border border-slate-200 hover:bg-[#0B2545] hover:text-white flex items-center justify-center transition-colors"
                        aria-label="Next testimonial"
                      >
                        <Icons.ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-center gap-2 mt-6">
                    {reviews.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveTestimonial(idx)}
                        className={`h-2 rounded-full transition-all ${idx === safeIdx ? 'w-7 bg-[#0B7D8C]' : 'w-2 bg-slate-200'}`}
                        aria-label={`View review ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })()}
        </div>
      </section>

      {/* Latest Insights / Blog Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal variant="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0EA5E9] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#0EA5E9]" />
                Growth Playbooks
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545]">
                Latest From Our Blog
              </h2>
            </div>
            <button onClick={() => navigate('blog')} className="text-sm font-bold text-[#0B7D8C] hover:text-[#0B2545] inline-flex items-center gap-1.5 group">
              Read All Articles <Icons.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-7">
            {BLOG_POSTS.slice(0, 3).map((post, idx) => (
              <Reveal key={post.id} variant="pop" delay={idx * 90}>
                <article
                  onClick={() => navigate('blog-detail', post.id)}
                  className="group cursor-pointer rounded-2xl bg-white border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="relative h-48 overflow-hidden">
                    <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                      <MediaVisual item={post} />
                    </div>
                    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${post.badgeClass}`}>
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-xs text-[#4E6275] mb-2">{post.date} • {post.readTime}</div>
                    <h3 className="text-lg font-extrabold text-[#0B2545] group-hover:text-[#0B7D8C] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4E6275] leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2.5">
                      <img src={post.authorAvatar} alt={post.author} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <div className="text-xs font-bold text-[#0B2545]">{post.author}</div>
                        <div className="text-[11px] text-[#4E6275]">{post.role}</div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Banner */}
      <section className="py-16 px-5 sm:px-8 bg-white">
        <Reveal variant="zoom-in">
          <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-gradient-to-r from-[#0B2545] via-[#0B7D8C] to-[#0EA5E9] p-10 sm:p-14 text-white text-center relative overflow-hidden shadow-2xl">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#F5B700]/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#10B981]/25 blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-black leading-tight">
                Ready to Build Your Next Growth Engine?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/85">
                Book a free 30-minute audit with our senior strategists and walk away with a prioritized 90-day roadmap.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => openConsultation()}
                  className="btn-sheen px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-white text-sm font-extrabold shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  Book Free Strategy Call
                </button>
                <button
                  onClick={() => navigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white text-white hover:text-[#0B2545] border border-white/40 text-sm font-bold transition-all"
                >
                  Contact Our Team
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

// ============================================================================
// ABOUT US PAGE
// ============================================================================
function AboutPage({ navigate, openConsultation, scrollY }) {
  return (
    <>
      <InnerBanner
        eyebrow="Who We Are"
        outlinedTitle="GROW YOUR"
        solidTitle="BUSINESS NOW"
        subtitle="MEET THE STRATEGISTS, CREATIVES & ENGINEERS"
        bgGradient="from-[#0B2545] via-[#1E3A5F] to-[#0B7D8C]"
        slashColor="#F5B700"
        scrollY={scrollY}
        breadcrumbs={[{ label: 'Homepage', onClick: () => navigate('home') }, { label: 'About Us' }]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="slide-right" className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#10B981] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" /> Our Story
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] leading-tight">
              Built to Replace Vanity Metrics With Real Revenue
            </h2>
            <p className="mt-4 text-[#4E6275] leading-relaxed">
              {SITE_CONFIG.fullName} started with a simple conviction: founders deserve transparent marketing partners who care as much about profit margins and sales pipelines as creative awards.
            </p>
            <p className="mt-3 text-[#4E6275] leading-relaxed">
              Today our cross-functional pods combine technical SEO, high-converting paid media, authentic editorial content, and rapid web engineering under one roof.
            </p>
            <div className="mt-7 grid sm:grid-cols-3 gap-4">
              {[
                { val: '2019', lbl: 'Founded', color: '#0B7D8C' },
                { val: '32+', lbl: 'Specialists', color: '#F97316' },
                { val: '14', lbl: 'Global Markets', color: '#6366F1' }
              ].map((item) => (
                <div key={item.lbl} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                  <div className="text-2xl font-black" style={{ color: item.color }}>{item.val}</div>
                  <div className="text-xs font-semibold text-[#4E6275] mt-1">{item.lbl}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal variant="zoom-in" delay={120} className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <SmartImage src={SITE_CONFIG.images.whoWeAre} alt="PulseForge agency team" className="w-full h-[360px] object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-[#FFF8F1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F97316] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#F97316]" /> Leadership
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545]">Meet the Core Team</h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {TEAM.map((member, idx) => (
              <Reveal key={member.name} variant="pop" delay={idx * 80}>
                <div className="bg-white rounded-3xl p-6 text-center border border-orange-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all h-full">
                  <div className="w-28 h-28 mx-auto rounded-full p-1" style={{ backgroundColor: member.ring }}>
                    <img src={member.photo} alt={member.name} className="w-full h-full rounded-full object-cover border-2 border-white" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#0B2545]">{member.name}</h3>
                  <div className="text-xs font-bold uppercase tracking-wider mt-0.5" style={{ color: member.ring }}>
                    {member.role}
                  </div>
                  <p className="mt-3 text-xs text-[#4E6275] leading-relaxed">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => openConsultation()}
              className="btn-sheen px-7 py-3.5 rounded-xl bg-[#0B2545] hover:bg-[#0B7D8C] text-white text-sm font-bold shadow-lg transition-colors"
            >
              Work With Our Team
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================================================
// SERVICES OVERVIEW PAGE (Filterable 9-Service Catalog)
// ============================================================================
function ServicesOverviewPage({ navigate, openConsultation, scrollY }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Growth', 'Creative', 'Tech'];
  const filtered = filter === 'All' ? SERVICES_DATA : SERVICES_DATA.filter((s) => s.category === filter);

  return (
    <>
      <InnerBanner
        eyebrow="What We Do"
        outlinedTitle="FULL-FUNNEL"
        solidTitle="SERVICES"
        subtitle="NINE SPECIALIZED CAPABILITIES UNDER ONE ROOF"
        bgGradient="from-[#0B2545] via-[#0E7490] to-[#6366F1]"
        slashColor="#10B981"
        scrollY={scrollY}
        breadcrumbs={[{ label: 'Homepage', onClick: () => navigate('home') }, { label: 'Services' }]}
      />

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all ${
                  filter === cat
                    ? 'bg-[#0B2545] text-white shadow-md'
                    : 'bg-white text-[#4E6275] border border-slate-200 hover:border-[#0B7D8C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((svc, idx) => (
              <Reveal key={svc.id} variant="pop" delay={(idx % 3) * 75}>
                <div
                  onClick={() => navigate('service-detail', svc.id)}
                  className="group cursor-pointer bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all flex flex-col h-full"
                >
                  <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${svc.accent.from}, ${svc.accent.to})` }} />
                  <div className="relative h-48 overflow-hidden">
                    <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                      <MediaVisual item={svc} />
                    </div>
                    <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${svc.accent.badge}`}>
                      {svc.category}
                    </span>
                    <div
                      className="w-11 h-11 rounded-xl text-white shadow-lg flex items-center justify-center absolute bottom-3 left-4"
                      style={{ background: `linear-gradient(135deg, ${svc.accent.from}, ${svc.accent.to})` }}
                    >
                      <svc.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-extrabold text-[#0B2545] group-hover:text-[#0B7D8C] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4E6275] leading-relaxed flex-1">
                      {svc.shortDesc}
                    </p>
                    <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-xs font-bold text-[#0B2545]">From {svc.pricing.inr[0].price}/mo</span>
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold" style={{ color: svc.accent.text }}>
                        Details <Icons.ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button
              onClick={() => openConsultation()}
              className="btn-sheen px-8 py-4 rounded-xl bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-white text-sm font-extrabold shadow-xl"
            >
              Need a Custom Package? Let&apos;s Talk
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================================================
// INDIVIDUAL SERVICE DETAIL PAGE
// ============================================================================
function ServiceDetailPage({ serviceId, navigate, openConsultation, scrollY }) {
  const service = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];
  const [currency, setCurrency] = useState('inr');
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setOpenFaq(0);
  }, [serviceId]);

  const plans = service.pricing[currency] || service.pricing.inr;

  return (
    <>
      <InnerBanner
        eyebrow={service.category}
        solidTitle={service.title}
        subtitle={service.heroSub}
        bgGradient={service.accent.gradientClass}
        slashColor="#FFFFFF33"
        scrollY={scrollY}
        breadcrumbs={[
          { label: 'Homepage', onClick: () => navigate('home') },
          { label: 'Services', onClick: () => navigate('services') },
          { label: service.title }
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="slide-right" className="lg:col-span-6">
            <h2 className="text-3xl font-extrabold text-[#0B2545]">Overview & Approach</h2>
            <p className="mt-4 text-[#4E6275] leading-relaxed">{service.overview}</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {service.deliverables.map((item) => (
                <div key={item} className="flex items-start gap-2.5 p-3 rounded-xl border" style={{ backgroundColor: service.accent.bgSoft, borderColor: service.accent.border }}>
                  <Icons.CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: service.accent.hex }} />
                  <span className="text-xs font-semibold text-[#0B2545]">{item}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => openConsultation(service.title)}
              className="btn-sheen mt-8 px-7 py-3.5 rounded-xl text-white text-sm font-extrabold shadow-lg"
              style={{ background: `linear-gradient(135deg, ${service.accent.from}, ${service.accent.to})` }}
            >
              Get a {service.title} Proposal
            </button>
          </Reveal>
          <Reveal variant="zoom-in" delay={100} className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-[340px] sm:h-[400px]">
              <MediaVisual item={service} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-[#0B2545]">Transparent Packages</h2>
              <p className="text-sm text-[#4E6275] mt-1">Flexible retainers designed to scale with your growth goals.</p>
            </div>
            <div className="inline-flex bg-white p-1 rounded-full border border-slate-200 self-start">
              {['inr', 'usd'].map((cur) => (
                <button
                  key={cur}
                  onClick={() => setCurrency(cur)}
                  className={`px-4 py-1.5 rounded-full text-xs font-extrabold uppercase transition-colors ${
                    currency === cur ? 'bg-[#0B2545] text-white' : 'text-[#4E6275]'
                  }`}
                >
                  {cur === 'inr' ? 'INR (₹)' : 'USD ($)'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {plans.map((plan, idx) => {
              const popular = idx === 1;
              return (
                <Reveal key={plan.name} variant="pop" delay={idx * 80}>
                  <div
                    className={`rounded-3xl p-7 flex flex-col h-full transition-all ${
                      popular
                        ? 'bg-[#0B2545] text-white shadow-2xl scale-[1.02] border-2'
                        : 'bg-white text-[#0D1B2A] border border-slate-200 shadow-sm'
                    }`}
                    style={popular ? { borderColor: service.accent.hex } : undefined}
                  >
                    {popular && (
                      <span
                        className="self-start px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white mb-3"
                        style={{ backgroundColor: service.accent.hex }}
                      >
                        Most Popular
                      </span>
                    )}
                    <h3 className="text-xl font-extrabold">{plan.name}</h3>
                    <div className="mt-3 text-3xl font-black">
                      {plan.price}
                      <span className={`text-xs font-semibold ml-1 ${popular ? 'text-white/70' : 'text-[#4E6275]'}`}>/ mo</span>
                    </div>
                    <p className={`mt-2 text-xs leading-relaxed ${popular ? 'text-white/80' : 'text-[#4E6275]'}`}>{plan.desc}</p>
                    <ul className="mt-6 space-y-2.5 flex-1">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs font-medium">
                          <Icons.Check className="w-4 h-4 shrink-0" style={{ color: popular ? '#10B981' : service.accent.hex }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => openConsultation(`${service.title} – ${plan.name}`)}
                      className={`btn-sheen mt-7 w-full py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all ${
                        popular ? 'text-white shadow-lg' : 'bg-slate-100 hover:bg-[#0B2545] hover:text-white text-[#0B2545]'
                      }`}
                      style={popular ? { background: `linear-gradient(135deg, ${service.accent.from}, ${service.accent.to})` } : undefined}
                    >
                      Select {plan.name}
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => (
              <div key={faq.q} className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#0B2545] hover:bg-slate-50"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <Icons.Minus className="w-4 h-4 shrink-0 text-[#0B7D8C]" /> : <Icons.Plus className="w-4 h-4 shrink-0 text-[#0B7D8C]" />}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 text-sm text-[#4E6275] leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================================================
// BLOG LISTING PAGE
// ============================================================================
function BlogListingPage({ navigate, scrollY }) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const categories = ['All', 'SEO', 'Content', 'Paid Ads', 'Social', 'Branding', 'Email'];

  const filtered = BLOG_POSTS.filter((p) => {
    const matchCat = cat === 'All' || p.category === cat;
    const matchQ = p.title.toLowerCase().includes(query.toLowerCase()) || p.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <>
      <InnerBanner
        eyebrow="Editorial & Insights"
        outlinedTitle="GROWTH"
        solidTitle="BLOG"
        subtitle="PRACTICAL PLAYBOOKS FROM OUR SENIOR TEAM"
        bgGradient="from-[#0B2545] via-[#0B7D8C] to-[#F97316]"
        slashColor="#F5B700"
        scrollY={scrollY}
        breadcrumbs={[{ label: 'Homepage', onClick: () => navigate('home') }, { label: 'Blog' }]}
      />

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <div className="relative w-full md:w-80">
              <Icons.Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]"
              />
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    cat === c ? 'bg-[#0B2545] text-white' : 'bg-white text-[#4E6275] border border-slate-200 hover:border-[#0B7D8C]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
              <p className="text-sm text-[#4E6275]">No articles matched your filter.</p>
              <button
                onClick={() => {
                  setQuery('');
                  setCat('All');
                }}
                className="mt-4 px-5 py-2 rounded-xl bg-[#0B7D8C] text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((post, idx) => (
                <Reveal key={post.id} variant="pop" delay={(idx % 3) * 75}>
                  <article
                    onClick={() => navigate('blog-detail', post.id)}
                    className="group cursor-pointer bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col h-full"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                        <MediaVisual item={post} />
                      </div>
                      <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${post.badgeClass}`}>
                        {post.category}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="text-xs text-[#4E6275] mb-2">{post.date} • {post.readTime}</div>
                      <h3 className="text-lg font-extrabold text-[#0B2545] group-hover:text-[#0B7D8C] transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4E6275] leading-relaxed flex-1">{post.excerpt}</p>
                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2.5">
                        <img src={post.authorAvatar} alt={post.author} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <div className="text-xs font-bold text-[#0B2545]">{post.author}</div>
                          <div className="text-[11px] text-[#4E6275]">{post.role}</div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

// ============================================================================
// BLOG DETAIL PAGE
// ============================================================================
function BlogDetailPage({ postId, navigate, showToast, scrollY }) {
  const post = BLOG_POSTS.find((p) => p.id === postId) || BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  const handleCopyLink = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
    } catch (err) {
      // Ignore clipboard permission errors in sandboxed previews
    }
    showToast('Article link copied!');
  };

  return (
    <>
      <InnerBanner
        eyebrow={`${post.category} • ${post.readTime}`}
        solidTitle={post.title}
        subtitle={`By ${post.author} • ${post.date}`}
        bgGradient="from-[#0B2545] via-[#0B7D8C] to-[#0E7490]"
        slashColor="#F5B700"
        showTeamPhotos={false}
        scrollY={scrollY}
        breadcrumbs={[
          { label: 'Homepage', onClick: () => navigate('home') },
          { label: 'Blog', onClick: () => navigate('blog') },
          { label: post.category }
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl overflow-hidden shadow-xl h-72 sm:h-96 mb-10">
            <MediaVisual item={post} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <img src={post.authorAvatar} alt={post.author} className="w-11 h-11 rounded-full object-cover" />
              <div>
                <div className="font-bold text-sm text-[#0B2545]">{post.author}</div>
                <div className="text-xs text-[#4E6275]">{post.role} • {post.date}</div>
              </div>
            </div>
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-[#0B2545] hover:bg-slate-50"
            >
              <Icons.Copy className="w-3.5 h-3.5" /> Share Article
            </button>
          </div>

          <div className="space-y-8">
            <p className="text-base font-medium text-[#0B2545] leading-relaxed">{post.excerpt}</p>
            {post.content.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-2xl font-extrabold text-[#0B2545] mb-3">{sec.heading}</h2>
                {sec.text && <p className="text-sm sm:text-base text-[#4E6275] leading-relaxed">{sec.text}</p>}
                {sec.bullets && (
                  <ul className="mt-4 space-y-2.5">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-[#0D1B2A]">
                        <Icons.CheckCircle className="w-4 h-4 text-[#10B981] mt-1 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-slate-200">
            <h3 className="text-xl font-extrabold text-[#0B2545] mb-6">Keep Reading</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {related.map((rp) => (
                <button
                  key={rp.id}
                  onClick={() => navigate('blog-detail', rp.id)}
                  className="text-left p-5 rounded-2xl border border-slate-200 hover:shadow-md hover:border-[#0B7D8C] transition-all"
                >
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold mb-2 ${rp.badgeClass}`}>{rp.category}</span>
                  <div className="font-extrabold text-sm text-[#0B2545] leading-snug">{rp.title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================================================
// CONTACT PAGE
// ============================================================================
function ContactPage({ navigate, scrollY }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <InnerBanner
        eyebrow="Let's Talk"
        outlinedTitle="CONTACT"
        solidTitle="OUR TEAM"
        subtitle="RESPONSE WITHIN ONE BUSINESS DAY"
        bgGradient="from-[#0B2545] via-[#0E7490] to-[#10B981]"
        slashColor="#F5B700"
        scrollY={scrollY}
        breadcrumbs={[{ label: 'Homepage', onClick: () => navigate('home') }, { label: 'Contact Us' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl overflow-hidden shadow-lg h-56">
              <SmartImage src={SITE_CONFIG.images.contactStudio} alt="PulseForge studio office" className="w-full h-full object-cover" />
            </div>
            {[
              { icon: Icons.Phone, color: '#10B981', label: 'Phone', value: SITE_CONFIG.phones.join(' / ') },
              { icon: Icons.Mail, color: '#0EA5E9', label: 'Email', value: SITE_CONFIG.email },
              { icon: Icons.MapPin, color: '#F97316', label: 'Office', value: SITE_CONFIG.address },
              { icon: Icons.Clock, color: '#6366F1', label: 'Hours', value: SITE_CONFIG.hours }
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0" style={{ backgroundColor: item.color }}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#4E6275]">{item.label}</div>
                  <div className="text-sm font-bold text-[#0B2545] mt-0.5">{item.value}</div>
                </div>
              </div>
            ))}
            <a
              href={SITE_CONFIG.socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn-sheen w-full py-3.5 rounded-xl bg-[#10B981] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <Icons.MessageCircle className="w-4 h-4" /> Chat Directly on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#F8FAFC] border border-slate-200 shadow-sm">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <Icons.CheckCircle className="w-9 h-9" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#0B2545]">Message Sent!</h2>
                  <p className="mt-2 text-sm text-[#4E6275]">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', message: '' });
                    }}
                    className="mt-6 px-6 py-3 rounded-xl bg-[#0B2545] text-white text-sm font-bold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#0B2545]">Send Us a Message</h2>
                    <p className="text-sm text-[#4E6275] mt-1">Share your goals and our strategists will prepare a clear response.</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name *" className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]" />
                    <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone Number *" className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]" />
                  </div>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Work Email *" className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]" />
                  <textarea required rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help accelerate your growth? *" className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B7D8C]" />
                  <button type="submit" className="btn-sheen w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0B2545] to-[#0B7D8C] text-white text-sm font-extrabold shadow-lg">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================================================
// CAREERS PAGE
// ============================================================================
function CareersPage({ navigate, showToast, scrollY }) {
  const [applyingRole, setApplyingRole] = useState(null);

  return (
    <>
      <InnerBanner
        eyebrow="Join The Team"
        outlinedTitle="BUILD YOUR"
        solidTitle="CAREER"
        subtitle="REMOTE-FRIENDLY, HIGH-OWNERSHIP GROWTH STUDIO"
        bgGradient="from-[#0B2545] via-[#6366F1] to-[#EC4899]"
        slashColor="#F5B700"
        scrollY={scrollY}
        breadcrumbs={[{ label: 'Homepage', onClick: () => navigate('home') }, { label: 'Careers' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="grid sm:grid-cols-3 gap-5 mb-14">
            {[
              { icon: Icons.Zap, color: '#F97316', title: 'High Autonomy', desc: 'Ship meaningful work without layers of bureaucracy.' },
              { icon: Icons.TrendingUp, color: '#10B981', title: 'Learning Stipend', desc: 'Annual budget for courses, certifications & books.' },
              { icon: Icons.Users, color: '#6366F1', title: 'Flexible Hybrid', desc: 'Work from our Noida studio or remotely across India.' }
            ].map((perk) => (
              <div key={perk.title} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 rounded-xl text-white flex items-center justify-center mb-3" style={{ backgroundColor: perk.color }}>
                  <perk.icon className="w-5 h-5" />
                </div>
                <div className="font-extrabold text-base text-[#0B2545]">{perk.title}</div>
                <div className="text-xs text-[#4E6275] mt-1 leading-relaxed">{perk.desc}</div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] mb-6">Open Positions ({OPEN_ROLES.length})</h2>
          <div className="space-y-4">
            {OPEN_ROLES.map((role, idx) => (
              <Reveal key={role.id} variant="pop" delay={idx * 70}>
                <div className="p-6 rounded-2xl border border-slate-200 bg-white hover:shadow-lg transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${role.badge}`}>{role.dept}</span>
                      <span className="text-xs font-semibold text-[#4E6275]">{role.location} • {role.type}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B2545]">{role.title}</h3>
                    <p className="text-sm text-[#4E6275] mt-1">{role.desc}</p>
                  </div>
                  <button
                    onClick={() => setApplyingRole(role)}
                    className="btn-sheen shrink-0 px-6 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#0B7D8C] text-white text-xs font-bold transition-colors"
                  >
                    Apply Now
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {applyingRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07192E]/70 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-7 max-w-md w-full shadow-2xl modal-pop">
            <h3 className="text-xl font-extrabold text-[#0B2545]">Apply: {applyingRole.title}</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setApplyingRole(null);
                showToast(`Application submitted for ${applyingRole.title}!`);
              }}
              className="mt-5 space-y-4"
            >
              <input required type="text" placeholder="Full Name" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
              <input required type="email" placeholder="Email Address" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
              <input required type="url" placeholder="Portfolio / LinkedIn URL" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setApplyingRole(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-[#4E6275]">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 rounded-xl bg-[#10B981] text-white text-sm font-bold">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

function FeedbackPage({ navigate, reviews, onAddReview, scrollY }) {
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [quote, setQuote] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddReview({
      name,
      title: title || 'Verified Client',
      quote,
      rating,
      accent: '#10B981',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
    });
    setSent(true);
    setName('');
    setTitle('');
    setQuote('');
  };

  return (
    <>
      <InnerBanner
        eyebrow="Your Voice Matters"
        outlinedTitle="CLIENT"
        solidTitle="FEEDBACK"
        subtitle="HELP US KEEP RAISING THE BAR"
        bgGradient="from-[#0B2545] via-[#EC4899] to-[#F97316]"
        slashColor="#F5B700"
        scrollY={scrollY}
        breadcrumbs={[{ label: 'Homepage', onClick: () => navigate('home') }, { label: 'Feedback' }]}
      />
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="p-7 rounded-3xl border border-slate-200 shadow-sm">
              {sent ? (
                <div className="text-center py-8">
                  <Icons.ThumbsUp className="w-12 h-12 text-[#10B981] mx-auto mb-3" />
                  <h2 className="text-2xl font-extrabold text-[#0B2545]">Thank You!</h2>
                  <p className="text-sm text-[#4E6275] mt-2">Your {rating}-star review is now live.</p>
                  <button onClick={() => setSent(false)} className="mt-5 px-5 py-2.5 rounded-xl bg-[#0B2545] text-white text-xs font-bold">Submit Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-xl font-extrabold text-[#0B2545]">Rate Your Experience</h2>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" onClick={() => setRating(n)} className="p-0.5">
                        <Icons.Star className={`w-7 h-7 ${n <= rating ? 'text-[#F5B700]' : 'text-slate-200'}`} filled={n <= rating} />
                      </button>
                    ))}
                  </div>
                  <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name *" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm" />
                  <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Role / Company" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm" />
                  <textarea required rows="4" value={quote} onChange={(e) => setQuote(e.target.value)} placeholder="Share what went well..." className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm" />
                  <button type="submit" className="btn-sheen w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0B2545] to-[#0B7D8C] text-white font-bold text-sm">
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-extrabold text-[#0B2545]">Client Reviews ({reviews.length})</h3>
            {reviews.map((rev, idx) => (
              <Reveal key={idx} variant="pop" delay={idx * 60}>
                <div className="p-6 rounded-2xl bg-[#FFF8F1] border border-orange-100">
                  <div className="flex gap-1 text-[#F5B700] mb-2">
                    {[...Array(rev.rating)].map((_, i) => <Icons.Star key={i} className="w-4 h-4" />)}
                  </div>
                  <p className="text-sm text-[#0D1B2A] leading-relaxed">&ldquo;{rev.quote}&rdquo;</p>
                  <div className="mt-4 flex items-center gap-3">
                    <img src={rev.avatar} alt={rev.name} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <div className="font-bold text-xs text-[#0B2545]">{rev.name}</div>
                      <div className="text-[11px] text-[#4E6275]">{rev.title}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function LegalPage({ type, navigate, scrollY }) {
  const titles = {
    refund: 'Refund Policy',
    privacy: 'Privacy & Cookie Policy',
    terms: 'Terms of Service'
  };
  return (
    <>
      <InnerBanner
        eyebrow="Legal Documentation"
        solidTitle={titles[type]}
        subtitle={`Last updated: December ${SITE_CONFIG.copyrightYear}`}
        bgGradient="from-[#0B2545] via-[#0B7D8C] to-[#0E7490]"
        slashColor="#F5B700"
        showTeamPhotos={false}
        scrollY={scrollY}
        breadcrumbs={[{ label: 'Homepage', onClick: () => navigate('home') }, { label: titles[type] }]}
      />
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6 text-sm text-[#4E6275] leading-relaxed">
          <h2 className="text-xl font-extrabold text-[#0B2545]">1. Overview</h2>
          <p>
            This document outlines the standard terms, policies, and client protections governing services provided by {SITE_CONFIG.fullName}.
          </p>
          <h2 className="text-xl font-extrabold text-[#0B2545]">2. Data & Transparency</h2>
          <p>
            Any information submitted via consultation forms, newsletters, or chat widgets is strictly used to respond to your inquiry and is never sold to third-party brokers.
          </p>
          <h2 className="text-xl font-extrabold text-[#0B2545]">3. Engagement & Billing</h2>
          <p>
            Monthly retainers are billed at the start of each cycle. Either party may pause or conclude ongoing engagements with 15 days written notice. Questions? Email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-bold text-[#0B7D8C]">{SITE_CONFIG.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
