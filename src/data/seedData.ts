import { FolderItem, FileItem, TodoItem } from '@/types';

// Minimal valid PDF data URL for out-of-the-box PDF preview & download
const SAMPLE_PDF_CONTENT = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length 120 >>
stream
BT
/F1 20 Tf
72 700 Td
(Personal File & Presentation Platform) Tj
/F1 12 Tf
0 -36 Td
(Sample PDF Document - Ready for Preview, Download & Presentation Mode.) Tj
ET
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000412 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
480
%%EOF`;

export const SAMPLE_PDF_DATA_URL = `data:application/pdf;base64,${
  typeof window !== 'undefined'
    ? window.btoa(SAMPLE_PDF_CONTENT)
    : Buffer.from(SAMPLE_PDF_CONTENT).toString('base64')
}`;

export const INITIAL_FOLDERS: FolderItem[] = [
  {
    id: 'folder-cs',
    name: 'Computer Science 101',
    subject: 'Algorithms & Systems',
    description: 'Lecture slides, algorithm cheat sheets, and system design PDFs.',
    color: '#1967d2',
    createdAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'folder-ux',
    name: 'Product Design & UX',
    subject: 'Design Systems',
    description: 'Wireframe decks, usability study reports, and UI guidelines.',
    color: '#1e8e3e',
    createdAt: '2026-12-05T14:30:00.000Z',
  },
  {
    id: 'folder-qbr',
    name: 'Quarterly Business Review',
    subject: 'Strategy & Metrics',
    description: 'Executive presentation decks, KPI summaries, and roadmap plans.',
    color: '#e37400',
    createdAt: '2026-12-10T09:15:00.000Z',
  },
  {
    id: 'folder-ml',
    name: 'Machine Learning Notes',
    subject: 'AI & Data Science',
    description: 'Neural network architectures, paper summaries, and lab decks.',
    color: '#9334e6',
    createdAt: '2026-12-15T16:45:00.000Z',
  },
];

export const INITIAL_FILES: FileItem[] = [
  {
    id: 'file-1',
    folderId: 'folder-cs',
    name: 'Distributed_Systems_Overview.pptx',
    type: 'ppt',
    size: '2.4 MB',
    updatedAt: '2026-12-20T11:00:00.000Z',
    notes: 'Emphasize CAP theorem trade-offs on slide 2. Mention Raft consensus.',
    slides: [
      {
        id: 's1',
        title: 'Distributed Systems Overview',
        bullets: [
          'Why distribute? Scalability, fault tolerance, and low latency',
          'Core challenges: partial failures, network partitions, clock skew',
          'Key properties: consistency, availability, partition tolerance',
        ],
        speakerNotes: 'Start with a real-world example of a multi-region database.',
      },
      {
        id: 's2',
        title: 'CAP Theorem & Consistency Models',
        bullets: [
          'CP systems prioritize consistency over availability during partitions',
          'AP systems remain available with eventual consistency',
          'Strong vs. Causal vs. Eventual consistency',
        ],
        speakerNotes: 'Draw the triangle on the whiteboard if time permits.',
      },
      {
        id: 's3',
        title: 'Consensus Algorithms (Raft & Paxos)',
        bullets: [
          'Leader election and log replication',
          'Quorum-based commits ensure safety',
          'Used in etcd, Consul, and CockroachDB',
        ],
        speakerNotes: 'Wrap up with Q&A on Raft leader election.',
      },
    ],
  },
  {
    id: 'file-2',
    folderId: 'folder-cs',
    name: 'Big_O_Cheat_Sheet.pdf',
    type: 'pdf',
    size: '420 KB',
    updatedAt: '2026-12-18T08:30:00.000Z',
    dataUrl: SAMPLE_PDF_DATA_URL,
    notes: 'Review graph traversal complexities before Friday session.',
  },
  {
    id: 'file-3',
    folderId: 'folder-ux',
    name: 'Design_System_Tokens_v2.pptx',
    type: 'ppt',
    size: '3.1 MB',
    updatedAt: '2026-12-22T15:20:00.000Z',
    notes: 'Highlight dark mode contrast ratios (WCAG AA).',
    slides: [
      {
        id: 'ux-1',
        title: 'Design System Tokens v2',
        bullets: [
          'Semantic color tokens for Light & Dark modes',
          '8px spatial grid and responsive breakpoints',
          'Typography scale with accessible line heights',
        ],
      },
      {
        id: 'ux-2',
        title: 'Component Accessibility',
        bullets: [
          'Minimum 4.5:1 contrast for body text',
          'Keyboard navigation and focus rings',
          'Reduced motion support for transitions',
        ],
      },
    ],
  },
  {
    id: 'file-4',
    folderId: 'folder-qbr',
    name: 'Q4_Executive_Summary.pdf',
    type: 'pdf',
    size: '1.8 MB',
    updatedAt: '2026-12-24T10:00:00.000Z',
    dataUrl: SAMPLE_PDF_DATA_URL,
    notes: 'Check page 1 revenue metrics before presenting to leadership.',
  },
  {
    id: 'file-5',
    folderId: 'folder-ml',
    name: 'Transformer_Architecture_Walkthrough.pptx',
    type: 'ppt',
    size: '4.0 MB',
    updatedAt: '2026-12-25T13:10:00.000Z',
    notes: 'Explain scaled dot-product attention step by step.',
    slides: [
      {
        id: 'ml-1',
        title: 'Attention Is All You Need',
        bullets: [
          'Self-attention replaces recurrent layers',
          'Parallelizable sequence processing',
          'Multi-head attention captures diverse relationships',
        ],
      },
      {
        id: 'ml-2',
        title: 'Positional Encoding & Feed-Forward',
        bullets: [
          'Sinusoidal or learned positional embeddings',
          'Layer normalization and residual connections',
          'Encoder-decoder vs. decoder-only architectures',
        ],
      },
    ],
  },
];

export const INITIAL_TODOS: TodoItem[] = [
  {
    id: 'todo-1',
    title: 'Finalize Distributed Systems slides for Monday',
    completed: false,
    createdAt: '2026-12-26T09:00:00.000Z',
    reminderAt: new Date(Date.now() + 3600 * 1000).toISOString(),
  },
  {
    id: 'todo-2',
    title: 'Review Q4 Executive Summary PDF metrics',
    completed: false,
    createdAt: '2026-12-26T10:30:00.000Z',
  },
  {
    id: 'todo-3',
    title: 'Organize Machine Learning lab notes into folder',
    completed: true,
    createdAt: '2026-12-25T16:00:00.000Z',
  },
];
