export type ServiceOption =
  | 'Network Repair'
  | 'Network Installation'
  | 'On-Site Support'
  | 'Remote Support';

export interface CapabilityItem {
  number: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  image?: string;
  imageAlt?: string;
  span: 'wide' | 'standard';
  serviceOption: ServiceOption;
}

export interface SymptomTriage {
  id: string;
  label: string;
  recommendedMode: 'onsite' | 'remote';
  recommendationTitle: string;
  explanation: string;
  serviceOption: ServiceOption;
}

export interface CaseOutcome {
  clientType: string;
  locationContext: string;
  metric: string;
  metricLabel: string;
  summary: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  unit: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
  action: 'remote-modal' | 'book';
  serviceOption: ServiceOption;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_network_rack_1795840484810.jpg';

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'Network Repair & Diagnostics',
    category: 'Signal · Routing · Switching',
    summary:
      'Pinpoint and resolve intermittent Wi-Fi drops, packet loss, double-NAT routing conflicts, and ISP handoff bottlenecks across homes and commercial spaces.',
    deliverables: [
      'Router, modem, and firewall configuration repair',
      'RF signal mapping and neighboring channel interference cleanup',
      'Damaged Ethernet jack and wall-line re-termination',
      'VPN, DNS, VLAN segmentation, and guest network isolation',
    ],
    span: 'standard',
    serviceOption: 'Network Repair',
  },
  {
    number: '02',
    title: 'Structured Installation & Cabling',
    category: 'Cat6 · Access Points · Racks',
    summary:
      'Cleanly routed wired and wireless infrastructure—terminated, port-mapped, and speed-certified so every desk and ceiling access point performs at full rated throughput.',
    deliverables: [
      'Cat6 and Cat6a wall drops, keystone jacks, and labeled faceplates',
      'Ceiling-mounted enterprise Wi-Fi (UniFi, TP-Link Omada)',
      'Patch panels, PoE switches, UPS battery backups, and wall-mount racks',
      'Point-to-point wireless bridges for detached offices and garages',
    ],
    image: '/src/assets/images/service_cabling_install_1795840484662.jpg',
    imageAlt: 'Network technician terminating and testing labeled Cat6 Ethernet cables at a wall patch panel',
    span: 'wide',
    serviceOption: 'Network Installation',
  },
  {
    number: '03',
    title: 'On-Site Computer & Office Support',
    category: 'Workstations · Printers · NAS',
    summary:
      'Hands-on hardware diagnostics, component upgrades, and multi-device workstation deployment directly at your residence or place of business.',
    deliverables: [
      'Desktop and laptop hardware diagnostics, NVMe SSD, and RAM upgrades',
      'Dual-monitor workstation deployment and clean under-desk cabling',
      'Shared network printers, Synology NAS storage, and automated backups',
      'VoIP desk phones, PoE security cameras, and smart office hubs',
    ],
    image: '/src/assets/images/service_onsite_repair_1795840485187.jpg',
    imageAlt: 'Technician performing hardware diagnostics on an open desktop workstation with dual monitors',
    span: 'wide',
    serviceOption: 'On-Site Support',
  },
  {
    number: '04',
    title: 'Encrypted Remote Tech Support',
    category: 'Software · OS · Router Tuning',
    summary:
      'Immediate, permission-based screen-sharing sessions to resolve software crashes, malware infections, email sync issues, and router settings without waiting for a truck roll.',
    deliverables: [
      'Malware, adware, and browser-hijack removal',
      'Windows and macOS performance tune-ups and driver remediation',
      'Microsoft 365, Google Workspace, and Outlook sync troubleshooting',
      'Remote router port forwarding, QoS prioritization, and firmware updates',
    ],
    image: '/src/assets/images/service_remote_support_1795840485478.jpg',
    imageAlt: 'Laptop displaying live Wi-Fi channel analytics and router configuration dashboard',
    span: 'standard',
    serviceOption: 'Remote Support',
  },
];

export const SYMPTOM_TRIAGE: SymptomTriage[] = [
  {
    id: 'outage',
    label: 'Internet completely down or dead wall jacks',
    recommendedMode: 'onsite',
    recommendationTitle: 'On-Site Technician Recommended',
    explanation:
      'Physical line faults, failed modems, and damaged keystone jacks cannot be reached remotely. We dispatch a technician with cable testers and replacement hardware.',
    serviceOption: 'Network Repair',
  },
  {
    id: 'cabling',
    label: 'Adding Cat6 drops, PoE switches, or ceiling Wi-Fi',
    recommendedMode: 'onsite',
    recommendationTitle: 'On-Site Installation Recommended',
    explanation:
      'We inspect wall pathways, run solid-copper Cat6/Cat6a lines, mount UniFi or Omada access points, and certify every drop with a digital cable qualifier.',
    serviceOption: 'Network Installation',
  },
  {
    id: 'software',
    label: 'Slow PC, pop-ups, Outlook errors, or printer offline',
    recommendedMode: 'remote',
    recommendationTitle: 'Instant Remote Support Recommended',
    explanation:
      'As long as your computer powers on and reaches the internet, we connect over an encrypted one-time session code within 15 minutes and fix the issue live.',
    serviceOption: 'Remote Support',
  },
  {
    id: 'wifi-tuning',
    label: 'Wi-Fi works near router but drops in other rooms',
    recommendedMode: 'onsite',
    recommendationTitle: 'On-Site RF Survey & Access Point Setup',
    explanation:
      'Thick walls and ISP combo routers starve distant rooms. We measure signal attenuation on-site and install hardwired access points or clean mesh backhauls.',
    serviceOption: 'Network Repair',
  },
];

export const CASE_OUTCOMES: CaseOutcome[] = [
  {
    clientType: 'Multi-Suite Dental Practice',
    locationContext: '3-Floor Office · 14 Workstations',
    metric: '99.9%',
    metricLabel: 'Sustained Wi-Fi & VoIP Uptime',
    summary:
      'Replaced an overloaded ISP gateway with a rack-mounted PoE switch, 4 ceiling UniFi access points, and isolated patient guest VLANs—eliminating daily imaging sync dropouts.',
  },
  {
    clientType: 'Accounting & Tax Advisory Firm',
    locationContext: 'Weekend Cutover · Zero Downtime',
    metric: '18 Drops',
    metricLabel: 'Cat6 Certified & Labeled',
    summary:
      'Pulled, terminated, and patch-paneled 18 shielded Cat6 Ethernet runs across private offices, complete with battery-backed UPS protection and printed port documentation.',
  },
  {
    clientType: 'Remote Engineering Consultant',
    locationContext: 'Same-Day Remote Remediation',
    metric: '14 Min',
    metricLabel: 'From Ticket to Resolved VPN & DNS',
    summary:
      'Diagnosed split-tunnel VPN DNS leaks and Windows network adapter driver conflicts via encrypted screen share, restoring full corporate file-server throughput before a client call.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'remote',
    name: 'Remote Support Session',
    subtitle: 'Online troubleshooting, malware cleanup & router tuning',
    price: '$65',
    unit: 'flat per issue',
    features: [
      'Up to 60 minutes live encrypted screen-share work',
      'Virus removal, OS repair, or email & printer fixes',
      'Router Wi-Fi channel and DNS optimization',
      '14-day same-issue follow-up guarantee',
    ],
    ctaLabel: 'Start Remote Session',
    action: 'remote-modal',
    serviceOption: 'Remote Support',
  },
  {
    id: 'onsite',
    name: 'On-Site Diagnostic & Repair',
    subtitle: 'Home or office visit by a senior network & PC technician',
    price: '$110',
    unit: 'first hour',
    featured: true,
    features: [
      'Includes local travel and full network/system diagnostic',
      'Network repair, PC hardware upgrade, or printer setup',
      '$85/hr billed in 30-minute increments after first hour',
      '30-day workmanship warranty on all repairs',
    ],
    ctaLabel: 'Book On-Site Visit',
    action: 'book',
    serviceOption: 'On-Site Support',
  },
  {
    id: 'install',
    name: 'Network Install & Cabling',
    subtitle: 'Structured wiring, patch panels & commercial Wi-Fi builds',
    price: '$149+',
    unit: 'per certified drop',
    features: [
      'Cat6 or Cat6a terminated, labeled, and speed-tested drops',
      'Ceiling access point, PoE switch, and wall-rack mounting',
      'Complimentary on-site walkthrough for 4+ cable runs',
      'Full port map and rack labeling documentation',
    ],
    ctaLabel: 'Request Install Quote',
    action: 'book',
    serviceOption: 'Network Installation',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: 'Is remote support safe? Can a technician reconnect after the session ends?',
    answer:
      'Yes, it is strictly one-time permission-based access. You launch a temporary encrypted session with a single-use code, watch every action live on your monitor, and can revoke control with one click. Once closed, no unattended background access remains on your computer.',
  },
  {
    question: 'Do you supply routers, switches, and Cat6 cabling, or can I provide my own hardware?',
    answer:
      'We work both ways. Our service vehicles stock commercial-grade solid-copper Cat6 cabling, keystone jacks, PoE switches, and UniFi/Omada Wi-Fi access points—or we can cleanly install, configure, and optimize equipment you have already purchased.',
  },
  {
    question: 'My internet provider says the line tests fine, yet Wi-Fi still drops. Can you fix that?',
    answer:
      'Yes—that is one of our most frequent repairs. ISP combo modem/routers often overheat under multi-device loads or suffer from neighboring channel congestion and wall attenuation. We isolate routing from dedicated hardwired wireless access points to deliver consistent full-bar coverage.',
  },
  {
    question: 'Do you support small businesses after hours to avoid disrupting staff?',
    answer:
      'Yes. IT by Z Solutions LLC regularly schedules cabling pulls, switch cutovers, and workstation rollouts during evenings or weekends so your staff arrives to a tested, working network.',
  },
];
