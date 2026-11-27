import { ExperienceItem } from '../types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'epic-lanka-intern',
    company: 'Epic Lanka (Pvt) Ltd.',
    location: 'Battaramulla, Sri Lanka',
    role: 'Full Stack Developer Intern',
    period: 'May 2026 – Present',
    team: 'Point of Sale (POS) & Financial Solutions Team',
    featured: true,
    overview:
      'Embedded in the core Point of Sale (POS) team at Epic Lanka, developing mission-critical SmartPOS software, low-level financial card payment drivers (ISO 8583), offline retail synchronization mesh networks, and payment terminal integrations.',
    technologies: [
      'Java',
      'Android SDK',
      'ISO 8583 (jPOS)',
      'MVVM Architecture',
      'Room DB (SQLite)',
      'Bluetooth RFCOMM/SPP',
      'Verifone POS SDK',
      'Nexgo POS SDK',
      'Spring Boot',
      'WebSockets',
      'C++ Native DLL',
      'REST APIs'
    ],
    responsibilities: [
      'Architect and develop production-grade Android SmartPOS cashiering and inventory software deployed directly onto commercial hardware (Verifone X990 and Nexgo terminals).',
      'Integrate secure ISO 8583 card payment packaging for EMV Chip, Contactless NFC, and magnetic stripe transactions with acquiring bank switches.',
      'Design peer-to-peer Bluetooth RFCOMM/SPP synchronization protocols allowing offline terminals to share real-time cart states and stock adjustments without internet connectivity.',
      'Perform rigorous end-to-end integration testing, manual compliance validation, and multi-currency (USD / MVR) host settlement reconciliations.'
    ],
    contributions: [
      'Engineered core modules of EPIC Payment Inventory System (EPIS) – SmartPOS, including dynamic bank discount engines (BDT), automated receipt canvas rendering, and zero-loss local SQLite database migrations.',
      'Developed real-time SoftNAC monitor dashboards tracking transaction switching pipelines, host uplink health, and Hardware Security Module (HSM) states.',
      'Executed full 4-device hardware certification for Bank of Maldives (BML) ECR project across Verifone X990 Pro+, X990 Pro, X990+, and legacy X990 devices.'
    ],
    systemsEngineered: [
      {
        name: 'EPIC Payment Inventory System (EPIS) – SmartPOS',
        badge: 'Enterprise Production System',
        description:
          'Mission-critical Android POS and retail inventory platform featuring barcode scanning, cart calculation, bank card discount evaluations, and offline multi-terminal mesh sync.',
        technologies: ['Java', 'Android SDK', 'Room DB', 'ISO 8583', 'Bluetooth SPP', 'Verifone / Nexgo SDKs'],
        highlights: [
          'Implemented integer minor-unit arithmetic to eliminate floating-point rounding errors in multi-tiered discounts.',
          'Built Bluetooth mesh cart sync enabling 5+ offline POS counters to reconcile checkout data concurrently.',
          'Eliminated race conditions in SQLite database transactions during high-volume barcode scanning.'
        ]
      },
      {
        name: 'Bank of Maldives (BML) ECR Integration & Terminal Certification',
        badge: 'FinTech Banking Integration',
        description:
          'Cross-device integration and protocol validation of native ECRLibrary.dll communication across four Verifone POS hardware variants.',
        technologies: ['C++ Win32 DLL', 'Verifone X990 Series', 'ISO 8583', 'APDU Hex Logging', 'Dual-Currency'],
        highlights: [
          'Validated 7-transaction ECR lifecycle: Sale, Pre-Auth, Pre-Comp, Void, Refund, Reversal, and Settlement.',
          'Verified automated 300-second timeout auto-reversals to prevent orphaned customer account debits.',
          'Resolved host settlement out-of-balance errors (Resp: 95) during dual-currency (USD 840 & MVR 462) batch closures.'
        ]
      },
      {
        name: 'PreveNet SoftNAC MONITOR',
        badge: 'Network Access & Security',
        description:
          'Real-time Network Access Control monitoring platform tracking high-frequency financial transaction switching pipelines and banking uplinks.',
        technologies: ['Java', 'Spring Boot', 'WebSockets', 'TCP/IP Sockets', 'MySQL', 'HSM Integration'],
        highlights: [
          'Engineered sub-second telemetry delivery using bi-directional WebSocket streaming.',
          'Implemented automated watchdog routines for bank switch uplink status and cryptographic HSM health.'
        ]
      }
    ]
  }
];
