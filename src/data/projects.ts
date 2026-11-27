import { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'smart-contract-vuln-detector',
    title: 'Multilingual Smart Contract Vulnerability Detector',
    subtitle: 'Cross-Language Blockchain Security Analyzer with Graph Neural Networks & CodeBERT',
    category: 'Research Projects',
    featured: true,
    status: 'Final-Year Research',
    period: '2026',
    companyOrContext: 'University of Ruhuna (Honours Thesis)',
    description:
      'A deep learning security framework designed to detect reentrancy, access control flaws, and integer overflows across Solidity, Vyper, and Rust smart contracts using AST graph representations.',
    longDescription:
      'Traditional static analysis tools (such as Slither and Mythril) struggle when smart contracts span multiple language ecosystems or utilize complex cross-contract delegates. This research proposes a unified representation model that converts smart contract source code into normalized Abstract Syntax Tree (AST) graphs and Control Flow Graphs (CFG), combined with semantic token embeddings from CodeBERT and GNN classification.',
    technologies: ['Python', 'PyTorch', 'Graph Neural Networks', 'CodeBERT', 'Tree-sitter', 'Solidity', 'Rust', 'Slither'],
    highlights: [
      'Normalized cross-language AST representations for Solidity, Vyper, and Solana Rust programs.',
      'Achieved superior precision and recall in detecting subtle reentrancy and unchecked transfer flaws compared to baseline heuristic linters.',
      'Constructed benchmark evaluation dataset combining historical mainnet exploits with synthetic vulnerability injections.'
    ],
    githubUrl: 'https://github.com/hewageumesha',
    accentColor: '#bbf438',
    metrics: [
      { label: 'Detection Accuracy', value: '94.2%' },
      { label: 'Supported Ecosystems', value: 'EVM & Solana' }
    ]
  },
  {
    id: 'epis-smartpos',
    title: 'EPIC Payment Inventory System (EPIS) – SmartPOS',
    subtitle: 'Mission-Critical Android POS & Retail Inventory System with ISO 8583 Banking Card Processing',
    category: 'Payment Applications',
    featured: true,
    status: 'Enterprise Production',
    period: '2026',
    companyOrContext: 'Epic Lanka (Pvt) Ltd.',
    description:
      'Enterprise Android SmartPOS solution running on Verifone and Nexgo hardware featuring barcode scanning, dynamic bank card discount calculation, and offline Bluetooth mesh synchronization.',
    longDescription:
      'Engineered for retail chains and enterprise merchants requiring instant checkout and offline resilience. The system integrates low-level EMV chip, contactless NFC, and magnetic stripe card payments packaged into ISO 8583 financial messages for direct host switching. It features a custom Bluetooth SPP protocol enabling offline checkout counters to reconcile store cart states without internet access.',
    technologies: ['Java', 'Android SDK', 'ISO 8583 (jPOS)', 'Room DB (SQLite)', 'Bluetooth RFCOMM/SPP', 'Verifone POS SDK', 'Nexgo POS SDK', 'RxJava'],
    highlights: [
      'Engineered integer minor-unit arithmetic algorithms for multi-tiered percentage and fixed bank card discount schemes.',
      'Designed offline Bluetooth mesh data synchronization preventing double-checkout conflicts.',
      'Built automated thermal receipt generation and dynamic canvas graphics rendering engines.'
    ],
    githubUrl: 'https://github.com/hewageumesha',
    accentColor: '#38bdf8',
    metrics: [
      { label: 'Hardware Platforms', value: 'Verifone & Nexgo' },
      { label: 'Offline Resilience', value: '100% P2P Bluetooth' }
    ]
  },
  {
    id: 'beastfuel-ecommerce',
    title: 'BEASTFUEL – Headless Fitness E-Commerce Platform',
    subtitle: 'High-Performance Full-Stack Nutrition Platform with RBAC, 2FA & Row-Level Security',
    category: 'Web Development',
    featured: true,
    status: 'Full-Stack Platform',
    period: '2024 – Present',
    companyOrContext: 'Independent Full-Stack Project',
    description:
      'Full-stack fitness nutrition e-commerce system featuring an interactive product catalog, persistent shopping carts, customer portals, and a secure admin management portal.',
    longDescription:
      'Built using React, TypeScript, and Tailwind CSS on the frontend with Supabase PostgreSQL at the backend. Implements PostgreSQL Row-Level Security (RLS) policies directly at the database layer to safeguard customer transactions, combined with Two-Factor Authentication (2FA) and Role-Based Access Control (RBAC). State synchronization is powered by Zustand and TanStack Query.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL RLS', 'Zustand', 'TanStack Query', 'Vite'],
    highlights: [
      'Fine-grained PostgreSQL Row-Level Security policies restricting customer data access strictly to authenticated session owners.',
      'Optimistic client-side cart updates with zero layout shift and sub-millisecond cached queries.',
      'Responsive dark-mode UI with accessible modal dialogs and seamless checkout flow.'
    ],
    githubUrl: 'https://github.com/hewageumesha',
    liveUrl: 'https://github.com/hewageumesha/beastfuel-supplements',
    accentColor: '#f59e0b',
    metrics: [
      { label: 'Security Standard', value: 'PostgreSQL RLS + 2FA' },
      { label: 'Lighthouse Score', value: '98/100' }
    ]
  },
  {
    id: 'bml-ecr-integration',
    title: 'Bank of Maldives (BML) ECR Terminal Integration',
    subtitle: 'Cross-Hardware ECR Protocol Certification & Multi-Currency Settlement Engine',
    category: 'Payment Applications',
    featured: true,
    status: 'Banking Integration',
    imageUrl: '/assets/projects/ecr-tester.png',
    period: '2026',
    companyOrContext: 'Epic Lanka / Bank of Maldives',
    description:
      'End-to-end integration and protocol certification across 4 Verifone terminal models verifying the complete 7-transaction ECR lifecycle in USD and Maldivian Rufiyaa (MVR).',
    longDescription:
      'Conducted rigorous functional validation and protocol verification of the native C++ ECRLibrary.dll communication interface with Verifone Android POS hardware. Validated Sale, Pre-Auth, Pre-Comp, Void, Refund, Reversal, and Settlement operations. Simulated hardware pullouts and network latency to verify automated 300-second timeout auto-reversals to ensure host ledger reconciliation.',
    technologies: ['C++ Win32 DLL', 'Verifone X990 Series', 'ISO 8583', 'APDU Hex Protocol', 'Dual-Currency USD/MVR'],
    highlights: [
      'Certified 100% backward compatibility across Verifone X990 Pro+, X990 Pro, X990+, and legacy X990 hardware.',
      'Resolved batch out-of-balance settlement discrepancies (Resp Code: 95) by enforcing strict Pre-Auth lifecycle states.',
      'Verified 12-digit zero-padded minor unit currency serialization and APDU hex transmission logs.'
    ],
    githubUrl: 'https://github.com/hewageumesha',
    accentColor: '#10b981',
    metrics: [
      { label: 'Hardware Models', value: '4 Terminal Variants' },
      { label: 'Transaction Lifecycle', value: '7 Core Operations' }
    ]
  },
  {
    id: 'softnac-monitor',
    title: 'PreveNet SoftNAC Network Monitor',
    subtitle: 'Real-Time Financial Transaction Switching Telemetry & Hardware Security Module Watchdog',
    category: 'Enterprise Software',
    featured: false,
    status: 'Enterprise Utility',
    period: '2026',
    companyOrContext: 'Epic Lanka (Pvt) Ltd.',
    description:
      'A real-time network access and health monitoring platform designed to oversee high-frequency financial transaction switching pipelines, bank uplink connectivity, and secure HSM states.',
    longDescription:
      'Engineered using Java Spring Boot and raw TCP/IP socket listeners to intercept and monitor financial network events. Delivers sub-second telemetry metrics via bi-directional WebSockets to interactive monitoring dashboards, providing instant alerts when cryptographic HSM interfaces or primary switch downlinks fluctuate.',
    technologies: ['Java', 'Spring Boot', 'WebSockets', 'JavaFX', 'TCP/IP Sockets', 'MySQL', 'HSM Integration'],
    highlights: [
      'Constructed non-blocking event-driven telemetry listeners capable of processing high-frequency transaction bursts.',
      'Implemented automated watchdog routines ensuring continuous cryptographic hardware security module heartbeat verification.'
    ],
    githubUrl: 'https://github.com/hewageumesha',
    accentColor: '#a855f7'
  },
  {
    id: 'aiesec-platform',
    title: 'AIESEC Member Management Platform',
    subtitle: 'Role-Based Membership Administration & Volunteer Governance System',
    category: 'Enterprise Software',
    featured: false,
    status: 'Production System',
    period: '2024',
    companyOrContext: 'AIESEC in Sri Lanka (Project Lead)',
    description:
      'Secure membership administration web portal with hierarchy management, email verification, Bcrypt password hashing, and granular Role-Based Access Control.',
    longDescription:
      'Developed to streamline volunteer onboarding, committee management, and performance tracking across local committees. Built with React on the frontend and a secure Spring Boot REST API backend with method-level authorization and token-based session verification.',
    technologies: ['React', 'Spring Boot', 'MySQL', 'Tailwind CSS', 'REST APIs', 'Bcrypt Security'],
    highlights: [
      'Architected hierarchical access scopes separating Team Leaders, Vice Presidents, and General Members.',
      'Served as Project Management Lead authoring Software Requirements Specifications (SRS) and managing sprint deliveries.'
    ],
    githubUrl: 'https://github.com/hewageumesha',
    accentColor: '#6366f1'
  },
  {
    id: 'cinema-scope-api',
    title: 'Cinema Scope Movie RESTful Microservice',
    subtitle: 'High-Performance Movie Catalog Service in Go with Gorilla Mux',
    category: 'Web Development',
    featured: false,
    status: 'Open Source',
    period: '2024',
    companyOrContext: 'Independent Backend Project',
    description:
      'A lightweight, concurrent Golang microservice providing full CRUD operations for managing movie datasets with Postman-verified endpoint suites.',
    longDescription:
      'Engineered to demonstrate idiomatic Go project structuring, clean architecture, and rapid JSON serialization without external ORM overhead. Utilizes Gorilla Mux routing with regex parameter validation and strict error handling middleware.',
    technologies: ['Go (Golang)', 'Gorilla Mux', 'REST API', 'JSON Handling', 'Postman Test Suite'],
    highlights: [
      'Idiomatic Go package structure with modular handlers, routers, and model definitions.',
      'Comprehensive automated Postman collection validating status codes and boundary payload structures.'
    ],
    githubUrl: 'https://github.com/hewageumesha',
    accentColor: '#06b6d4'
  },
  {
    id: 'educipher-crypto',
    title: 'EduCipher – Symmetric Encryption Visualizer',
    subtitle: 'Interactive Block Cipher Suite with Custom S-Box, P-Box & XOR Key Mixing',
    category: 'Research Projects',
    featured: false,
    status: 'Academic Project',
    period: '2023',
    companyOrContext: 'University of Ruhuna',
    description:
      'An educational cryptographic tool developed in Java to demonstrate the internal mathematical mechanics of modern block ciphers and reversible symmetric encryption.',
    longDescription:
      'Features custom-built non-linear substitution matrices (S-boxes), bit-level permutation pipelines (P-boxes), and XOR key scheduling with a 32-bit hexadecimal key. Provides visual step-by-step conversions between binary, ASCII, and hexadecimal states.',
    technologies: ['Java', 'Cryptography', 'S-Box Substitution', 'Bitwise Manipulation', 'Information Security'],
    highlights: [
      'Engineered bi-directional mathematical transformation matrices ensuring zero-loss encryption and decryption cycles.',
      'Interactive console visualizer illustrating bit permutation and diffusion steps.'
    ],
    githubUrl: 'https://github.com/hewageumesha',
    accentColor: '#ec4899'
  }
];
