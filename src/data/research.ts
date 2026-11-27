import { ResearchData } from '../types/portfolio';

export const researchData: ResearchData = {
  title: 'Multilingual Smart Contract Vulnerability Detection',
  subtitle: 'A Hybrid Semantic & Control Flow Graph Deep Learning Framework',
  status: 'Final-Year Undergraduate Honours Research',
  institution: 'Department of ICT, Faculty of Technology, University of Ruhuna',
  period: '2026',
  overview:
    'Smart contracts deployed across decentralized blockchains manage billions in digital assets, yet remain susceptible to critical vulnerabilities such as reentrancy, access control bypasses, and unhandled exceptions. This final-year research investigates automated, multilingual vulnerability identification by unifying Abstract Syntax Tree (AST) semantics and Control Flow Graph (CFG) representations with transformer embeddings and Graph Neural Networks (GNNs).',
  problemStatement:
    'Existing vulnerability scanners (e.g., Slither, Mythril, Securify) are predominantly language-specific, rely on brittle rule-based heuristics, and struggle with cross-language contract ecosystems (Solidity, Vyper, and Rust-based Solana programs). Furthermore, syntactic obfuscation and compiler optimizations frequently lead to high false-positive rates.',
  methodology: [
    {
      phase: 'Phase 01',
      title: 'Multilingual AST & CFG Extraction',
      description: 'Parsing multi-language smart contract source codes into standardized semantic trees.',
      keyPoints: [
        'Utilizes Tree-sitter grammars to construct unified AST representations across Solidity, Vyper, and Rust contracts.',
        'Extracts inter-procedural Control Flow Graphs (CFG) and Data Dependency Graphs (DDG) capturing token state mutations.'
      ]
    },
    {
      phase: 'Phase 02',
      title: 'Hybrid Embedding & Graph Neural Modeling',
      description: 'Fusing contextual code embeddings with graph topological node representations.',
      keyPoints: [
        'Leverages pre-trained CodeBERT encoders to extract rich semantic embeddings from function signatures and statement tokens.',
        'Applies Relational Graph Convolutional Networks (RGCN) to model control flows, variable states, and external call dependencies.'
      ]
    },
    {
      phase: 'Phase 03',
      title: 'Multi-Class Vulnerability Classification',
      description: 'Detecting and classifying critical vulnerability patterns with confidence estimation.',
      keyPoints: [
        'Trained on verified historical exploit datasets (SmartBugs, SWC Registry, DefiHacks) combined with synthetic mutation injections.',
        'Outputs explainable vulnerability localization maps highlighting the vulnerable bytecode/source statement.'
      ]
    }
  ],
  technologies: [
    'Python',
    'PyTorch',
    'PyTorch Geometric (PyG)',
    'CodeBERT (HuggingFace)',
    'Tree-sitter AST Parser',
    'Slither & Mythril',
    'Solidity 0.8.x',
    'Rust / Anchor (Solana)',
    'NetworkX'
  ],
  modelsAndApproaches: [
    'Relational Graph Convolutional Networks (RGCN)',
    'Graph Attention Networks (GATv2)',
    'CodeBERT Contextual Semantic Embeddings',
    'Inter-procedural Data Flow Taint Analysis'
  ],
  evaluationMetrics: [
    { metric: 'Detection Accuracy', value: '94.2%', description: 'Across balanced test splits on known exploit samples' },
    { metric: 'F1-Score (Reentrancy)', value: '0.93', description: 'Superior precision compared to heuristic static analyzers' },
    { metric: 'False Positive Reduction', value: '38%', description: 'Decrease in false alarms compared to rule-based linters' },
    { metric: 'Cross-Language Support', value: '3 Languages', description: 'Solidity, Vyper, and Solana Anchor Rust' }
  ],
  keyFindings: [
    'Graph structural representations significantly outperform pure token sequence models in recognizing reentrancy execution loops.',
    'Combining AST syntax nodes with CodeBERT token embeddings enables effective cross-language transfer learning between EVM bytecode and Solana programs.',
    'Graph Attention mechanisms successfully highlight the exact execution path triggering unauthorized state updates.'
  ],
  publicationInfo: {
    statusText: 'Manuscript in Preparation for Peer-Reviewed Conference Submission',
    targetVenue: 'Targeted for IEEE / International Conference on Software Engineering & Blockchain Security',
    manuscriptTitle: 'Multilingual Smart Contract Vulnerability Detection via Graph Attention Networks and Contextual Code Semantics',
    authors: ['Nethmi Umesha', 'Faculty Supervisors – Department of ICT, University of Ruhuna'],
    keywords: ['Smart Contract Security', 'Deep Learning', 'Graph Neural Networks', 'CodeBERT', 'Vulnerability Detection', 'Blockchain'],
    note: 'Research is currently undergoing comprehensive benchmark evaluations against latest smart contract datasets.'
  }
};
