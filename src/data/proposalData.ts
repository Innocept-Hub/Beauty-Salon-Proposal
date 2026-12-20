export type TabId = 'overview' | 'frontend' | 'backend' | 'owner' | 'vision';

export type IconKey =
  | 'sparkles'
  | 'smartphone'
  | 'search'
  | 'list'
  | 'calendar'
  | 'message'
  | 'gift'
  | 'image'
  | 'star'
  | 'mapPin'
  | 'globe'
  | 'compass'
  | 'checkCircle'
  | 'receipt'
  | 'user'
  | 'users'
  | 'scissors'
  | 'building'
  | 'package'
  | 'shoppingBag'
  | 'creditCard'
  | 'barChart'
  | 'tag'
  | 'megaphone'
  | 'link'
  | 'download'
  | 'plug'
  | 'settings'
  | 'map'
  | 'refresh'
  | 'wallet'
  | 'zap'
  | 'trendingUp'
  | 'layers'
  | 'lock'
  | 'shield'
  | 'shieldCheck'
  | 'arrowUpCircle'
  | 'copy'
  | 'grid'
  | 'monitor'
  | 'phoneCrown';

export interface ProposalFeature {
  title: string;
  desc: string;
  icon: IconKey;
}

export interface BackendFeature extends ProposalFeature {
  category: string;
}

export interface BackendMatrixRow {
  category: string;
  features: string;
  icon: IconKey;
}

export type BranchKey = 'all' | 'main' | 'vip';

export interface MockBranchData {
  rev: string;
  growth: string;
  bookings: string;
  status: string;
  staff: string;
  transfer: string;
  stock: string;
  alert: string;
}

export const BRAND_CONFIG = {
  eyebrow: 'PROPOSAL',
  brandName: 'ASH BEAUTY',
  whatsappNumber: '971509196975',
  whatsappDisplay: '+971 50 9196975',
  whatsappUrl:
    'https://wa.me/971509196975?text=Hello%2C%20I%20reviewed%20the%20ASH%20Digital%20Ecosystems%20proposal%20and%20would%20like%20to%20discuss%20the%20next%20steps.',
} as const;

export const TAB_ORDER: readonly TabId[] = [
  'overview',
  'frontend',
  'backend',
  'owner',
  'vision',
] as const;

export const TAB_TITLES: Record<TabId, string> = {
  overview: 'ASH - DIGITAL ECOSYSTEMS',
  frontend: '1. Frontend – Website & App',
  backend: '2. Backend – Salon System',
  owner: '3. Owner Dashboard App',
  vision: 'Ownership & Vision',
};

// 1. FRONTEND FEATURES (11 Complete Items)
export const FRONTEND_FEATURES: ProposalFeature[] = [
  {
    title: 'Branded Website',
    desc: "A beautiful, modern website that reflects your salon's brand, services and personality.",
    icon: 'sparkles',
  },
  {
    title: 'Mobile-Friendly & App-Like Experience',
    desc: 'A seamless experience across phones, tablets and desktops, with the ability to add the website to a mobile home screen.',
    icon: 'smartphone',
  },
  {
    title: 'SEO Optimized',
    desc: 'Helps potential customers discover your salon through Google searches.',
    icon: 'search',
  },
  {
    title: 'Services & Price Catalogue',
    desc: 'Showcase your treatments, service descriptions, prices and packages.',
    icon: 'list',
  },
  {
    title: 'Online Appointment Booking',
    desc: 'Allow customers to explore available services, select their preferred treatments and request or book appointments online.',
    icon: 'calendar',
  },
  {
    title: 'WhatsApp Integration',
    desc: 'Let customers contact your salon directly for enquiries and assistance.',
    icon: 'message',
  },
  {
    title: 'Offers & Promotions',
    desc: 'Highlight special discounts, seasonal offers and exclusive packages.',
    icon: 'gift',
  },
  {
    title: 'Gallery & Portfolio',
    desc: 'Showcase your salon, staff, treatments and best work.',
    icon: 'image',
  },
  {
    title: 'Customer Reviews',
    desc: 'Display testimonials and Google reviews to build trust.',
    icon: 'star',
  },
  {
    title: 'Google Maps & Directions',
    desc: 'Help customers easily locate and visit your salon.',
    icon: 'mapPin',
  },
  {
    title: 'Arabic & English Support',
    desc: 'Cater to both Arabic-speaking and English-speaking customers.',
    icon: 'globe',
  },
];

// 2. BACKEND MODULE SUMMARY TABLE (Exact 7 Categories from Document)
export const BACKEND_MATRIX: BackendMatrixRow[] = [
  {
    category: 'Dashboard & Scheduling',
    features: 'Overview, Calendar, Bookings',
    icon: 'calendar',
  },
  {
    category: 'Customer Management',
    features: 'Clients, Messages, Feedback, Import Guests',
    icon: 'users',
  },
  {
    category: 'Salon Operations',
    features: 'Services, Suites, Team, Orders',
    icon: 'building',
  },
  {
    category: 'Products & Inventory',
    features: 'Products, Stock, Packages',
    icon: 'package',
  },
  {
    category: 'Finance & Performance',
    features: 'Financials, Reports',
    icon: 'barChart',
  },
  {
    category: 'Marketing & Bookings',
    features: 'Booking Link, Promotions',
    icon: 'megaphone',
  },
  {
    category: 'System & Integrations',
    features: 'Webhooks, Control, Settings',
    icon: 'settings',
  },
];

// 2. BACKEND DETAILED FEATURES (All 21 Complete Items)
export const BACKEND_FEATURES: BackendFeature[] = [
  {
    title: 'Centralised Admin Dashboard',
    desc: "Get an overview of your salon's activities, bookings and business operations from one place.",
    category: 'Dashboard & Scheduling',
    icon: 'compass',
  },
  {
    title: 'Calendar & Appointment Management',
    desc: 'Manage your salon calendar, view appointments and organise daily booking schedules.',
    category: 'Dashboard & Scheduling',
    icon: 'calendar',
  },
  {
    title: 'Booking Management',
    desc: 'View, track and manage customer bookings throughout their entire appointment journey.',
    category: 'Dashboard & Scheduling',
    icon: 'checkCircle',
  },
  {
    title: 'Order Management',
    desc: 'Manage customer orders and keep track of order activities.',
    category: 'Salon Operations',
    icon: 'receipt',
  },
  {
    title: 'Customer & Client Management',
    desc: 'Maintain customer profiles, contact details and client records.',
    category: 'Customer Management',
    icon: 'user',
  },
  {
    title: 'Staff & Team Management',
    desc: 'Manage your team and organise staff-related operations.',
    category: 'Salon Operations',
    icon: 'users',
  },
  {
    title: 'Services Management',
    desc: "Add, edit and manage your salon's services, categories, pricing and offerings.",
    category: 'Salon Operations',
    icon: 'scissors',
  },
  {
    title: 'Suite Management',
    desc: "Manage your salon's suites and associated resources.",
    category: 'Salon Operations',
    icon: 'layers',
  },
  {
    title: 'Product Management',
    desc: 'Maintain your product catalogue and manage products offered by your salon.',
    category: 'Products & Inventory',
    icon: 'shoppingBag',
  },
  {
    title: 'Inventory & Stock Management',
    desc: 'Keep track of stock, product availability and inventory.',
    category: 'Products & Inventory',
    icon: 'package',
  },
  {
    title: 'Financial Management',
    desc: "Manage and monitor your salon's financial transactions and records.",
    category: 'Finance & Performance',
    icon: 'creditCard',
  },
  {
    title: 'Business Reports & Analytics',
    desc: "Get insights into your salon's bookings, finances and overall business performance.",
    category: 'Finance & Performance',
    icon: 'barChart',
  },
  {
    title: 'Promotions & Discounts Management',
    desc: 'Create and manage promotional campaigns, discounts and special offers.',
    category: 'Marketing & Bookings',
    icon: 'tag',
  },
  {
    title: 'Packages Management',
    desc: 'Create and manage service packages and bundled offerings.',
    category: 'Products & Inventory',
    icon: 'gift',
  },
  {
    title: 'Messages & Communication',
    desc: 'Manage customer messages and communication.',
    category: 'Customer Management',
    icon: 'message',
  },
  {
    title: 'Customer Feedback Management',
    desc: 'View and manage customer feedback and reviews.',
    category: 'Customer Management',
    icon: 'star',
  },
  {
    title: 'Booking Link Management',
    desc: "Generate and manage your salon's online booking link.",
    category: 'Marketing & Bookings',
    icon: 'link',
  },
  {
    title: 'Guest Import',
    desc: 'Import existing customer or guest records into your system.',
    category: 'Customer Management',
    icon: 'download',
  },
  {
    title: 'Webhook Integrations',
    desc: 'Connect your management system with external platforms and services through webhooks.',
    category: 'System & Integrations',
    icon: 'plug',
  },
  {
    title: 'System Controls & Settings',
    desc: "Configure and manage your salon's system settings and operational preferences.",
    category: 'System & Integrations',
    icon: 'settings',
  },
  {
    title: 'Multi-Branch Management',
    desc: 'Manage and switch between salon branches from a centralised interface, where applicable.',
    category: 'System & Integrations',
    icon: 'map',
  },
];

// 3. OWNER DASHBOARD FEATURES (All 11 Complete Items)
export const OWNER_FEATURES: ProposalFeature[] = [
  {
    title: 'Multi-Branch Overview',
    desc: 'View all your salon branches from one centralized dashboard and switch between locations whenever needed.',
    icon: 'building',
  },
  {
    title: 'Live Booking Overview',
    desc: 'See how many appointments each branch has today, upcoming bookings, completed appointments and cancellations.',
    icon: 'calendar',
  },
  {
    title: 'Branch Performance Tracking',
    desc: 'Compare branch performance, bookings, revenue and overall business activity.',
    icon: 'barChart',
  },
  {
    title: 'Staff Distribution & Management',
    desc: 'See which employees are working at each branch, their schedules and availability.',
    icon: 'users',
  },
  {
    title: 'Staff Transfers & Allocation',
    desc: 'Monitor staff movements between branches and manage staff transfers or reassignments.',
    icon: 'refresh',
  },
  {
    title: 'Branch-Wise Sales & Financials',
    desc: 'Track revenue, payments, expenses and financial performance across individual branches.',
    icon: 'wallet',
  },
  {
    title: 'Product Sales & Stock Monitoring',
    desc: 'See which beauty products are selling, weekly sales performance and stock availability at each location.',
    icon: 'shoppingBag',
  },
  {
    title: 'Centralized Inventory Monitoring',
    desc: 'Monitor stock across branches and identify products that need replenishment or redistribution.',
    icon: 'package',
  },
  {
    title: 'Branch Activity Monitoring',
    desc: 'Keep track of daily operational activities and booking statuses at each location.',
    icon: 'zap',
  },
  {
    title: 'Performance Reports',
    desc: 'Access daily, weekly and monthly business reports without logging into each branch separately.',
    icon: 'trendingUp',
  },
  {
    title: 'Remote Management',
    desc: 'Access your owner dashboard from your mobile phone, tablet or computer, wherever you are.',
    icon: 'smartphone',
  },
];

// Illustrative Multi-Branch Data for Interactive Owner Preview
export const MOCK_BRANCHES: Record<BranchKey, MockBranchData> = {
  all: {
    rev: 'AED 18,450',
    growth: '▲ +14% vs last week',
    bookings: '46 Appts',
    status: '32 Completed • 14 Upcoming',
    staff: '18 Specialists',
    transfer: '2 scheduled transfers',
    stock: '96% In Stock',
    alert: '3 items low across branches',
  },
  main: {
    rev: 'AED 11,200',
    growth: '▲ +11% vs last week',
    bookings: '29 Appts',
    status: '21 Completed • 8 Upcoming',
    staff: '11 Specialists',
    transfer: 'All staff on shift',
    stock: '98% In Stock',
    alert: '1 item low at Main Salon',
  },
  vip: {
    rev: 'AED 7,250',
    growth: '▲ +19% vs last week',
    bookings: '17 Appts',
    status: '11 Completed • 6 Upcoming',
    staff: '7 Specialists',
    transfer: '2 staff arriving at 4 PM',
    stock: '93% In Stock',
    alert: '2 items low at VIP Branch',
  },
};

export const PROPOSAL_SUMMARY_TEXT = [
  'SALON DIGITAL ECOSYSTEM PROPOSAL',
  'Three Interconnected Platforms:',
  '1. Frontend – Customer-Facing Website / Mobile App (11 features: Branded Website, Mobile App-like Experience, SEO, Services & Price Catalogue, Online Booking, WhatsApp Integration, Offers, Gallery, Reviews, Google Maps, Arabic & English Support)',
  '2. Backend – Complete Salon Management System (21 features across Dashboard & Scheduling, Customer Management, Salon Operations, Products & Inventory, Finance & Performance, Marketing & Bookings, System & Integrations & Multi-Branch Management)',
  '3. Owner Dashboard – Mobile Management App (11 features: Multi-Branch Overview, Live Bookings, Branch Performance, Staff Distribution & Transfers, Sales & Financials, Product & Inventory Monitoring, Reports, Remote Management)',
  "Your business. Your platform. Your control. Move from renting your salon's digital infrastructure to owning your own.",
].join('\n\n');

export const QUICK_SEARCH_CHIPS = [
  'WhatsApp',
  'Branch',
  'Stock',
  'Staff',
  'Arabic',
] as const;

export const TOTAL_FEATURE_COUNT =
  FRONTEND_FEATURES.length + BACKEND_FEATURES.length + OWNER_FEATURES.length;
