export interface Initiative {
  id: string;
  name: string;
  program: string;
  status: 'Planning' | 'Active' | 'On Hold' | 'Completed';
  sponsor: string;
  startDate: string;
  endDate: string;
  description: string;
}

export const initiativesData: Initiative[] = [
  {
    id: 'INIT-001',
    name: 'Student Experience Enhancement Program',
    program: 'Digital Transformation Initiative',
    status: 'Active',
    sponsor: 'Chief Student Officer',
    startDate: '2024-01-15',
    endDate: '2026-12-31',
    description: 'Multi-year program to enhance student digital experience across all touchpoints'
  },
  {
    id: 'INIT-002',
    name: 'Cloud Infrastructure Migration',
    program: 'Digital Transformation Initiative',
    status: 'Active',
    sponsor: 'Chief Information Officer',
    startDate: '2024-06-01',
    endDate: '2025-12-31',
    description: 'Migrate on-premise infrastructure to cloud platforms for improved scalability'
  },
  {
    id: 'INIT-003',
    name: 'Cybersecurity Maturity Enhancement',
    program: 'Risk & Compliance Program',
    status: 'Active',
    sponsor: 'Chief Information Security Officer',
    startDate: '2024-03-01',
    endDate: '2025-09-30',
    description: 'Enhance enterprise cybersecurity posture to industry best practices'
  },
  {
    id: 'INIT-004',
    name: 'Supply Chain Digital Transformation',
    program: 'Operational Excellence Program',
    status: 'Planning',
    sponsor: 'Chief Operations Officer',
    startDate: '2025-02-01',
    endDate: '2026-06-30',
    description: 'Digitize and optimize end-to-end supply chain processes'
  },
  {
    id: 'INIT-005',
    name: 'Customer Portal Modernization',
    program: 'Customer Experience Initiative',
    status: 'Active',
    sponsor: 'Chief Customer Officer',
    startDate: '2024-09-01',
    endDate: '2025-12-31',
    description: 'Redesign customer-facing portals for improved engagement and self-service'
  },
  {
    id: 'INIT-006',
    name: 'Data Analytics Platform',
    program: 'Digital Transformation Initiative',
    status: 'Active',
    sponsor: 'Chief Data Officer',
    startDate: '2024-04-01',
    endDate: '2025-11-30',
    description: 'Build enterprise-wide data analytics and business intelligence platform'
  },
  {
    id: 'INIT-007',
    name: 'HR Systems Modernization',
    program: 'People & Culture Transformation',
    status: 'Planning',
    sponsor: 'Chief People Officer',
    startDate: '2025-03-01',
    endDate: '2026-08-31',
    description: 'Replace legacy HR systems with modern cloud-based HRIS'
  },
  {
    id: 'INIT-008',
    name: 'Campus Sustainability Initiative',
    program: 'Sustainability Program',
    status: 'Active',
    sponsor: 'Sustainability Director',
    startDate: '2024-01-01',
    endDate: '2027-12-31',
    description: 'Comprehensive program to achieve carbon neutrality and sustainable operations'
  },
  {
    id: 'INIT-009',
    name: 'Research Collaboration Platform',
    program: 'Research Excellence Program',
    status: 'Active',
    sponsor: 'Deputy Vice-Chancellor Research',
    startDate: '2024-07-01',
    endDate: '2025-12-31',
    description: 'Digital platform to facilitate research collaboration and knowledge sharing'
  },
  {
    id: 'INIT-010',
    name: 'Financial Systems Upgrade',
    program: 'Finance Transformation',
    status: 'Planning',
    sponsor: 'Chief Financial Officer',
    startDate: '2025-01-01',
    endDate: '2026-03-31',
    description: 'Upgrade ERP financial modules for improved financial management'
  },
  {
    id: 'INIT-011',
    name: 'Mobile-First Learning Initiative',
    program: 'Digital Transformation Initiative',
    status: 'Active',
    sponsor: 'Pro Vice-Chancellor Learning & Teaching',
    startDate: '2024-02-01',
    endDate: '2025-08-31',
    description: 'Develop mobile-first learning experiences for flexible education delivery'
  },
  {
    id: 'INIT-012',
    name: 'API Economy & Integration Platform',
    program: 'Digital Transformation Initiative',
    status: 'Planning',
    sponsor: 'Chief Technology Officer',
    startDate: '2025-04-01',
    endDate: '2026-09-30',
    description: 'Build enterprise integration platform and API management capabilities'
  },
  {
    id: 'INIT-013',
    name: 'Marketing Automation Platform',
    program: 'Marketing Transformation',
    status: 'Active',
    sponsor: 'Chief Marketing Officer',
    startDate: '2024-08-01',
    endDate: '2025-10-31',
    description: 'Implement marketing automation for improved student recruitment'
  },
  {
    id: 'INIT-014',
    name: 'Blockchain Credentials Initiative',
    program: 'Innovation & Digital Credentials',
    status: 'Planning',
    sponsor: 'Chief Digital Officer',
    startDate: '2025-06-01',
    endDate: '2026-12-31',
    description: 'Issue blockchain-based digital credentials and micro-credentials'
  },
  {
    id: 'INIT-015',
    name: 'Campus Safety & Security Enhancement',
    program: 'Campus Operations Program',
    status: 'Active',
    sponsor: 'Director Campus Services',
    startDate: '2024-05-01',
    endDate: '2025-12-31',
    description: 'Enhance campus safety through digital monitoring and emergency response systems'
  }
];
