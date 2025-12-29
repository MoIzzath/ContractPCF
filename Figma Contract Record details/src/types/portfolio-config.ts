/**
 * Portfolio Configuration for Business Case ID Generation
 * Format: BC-<PORTFOLIO_CODE>-<SEQUENCE>-v<VERSION>
 */

export interface PortfolioConfig {
  code: string;
  name: string;
  description: string;
}

export const PORTFOLIO_CODES: Record<string, PortfolioConfig> = {
  'Digital Foundation': {
    code: 'DF',
    name: 'Digital Foundation',
    description: 'Core infrastructure, security, and foundational technology capabilities'
  },
  'Data & Analytics': {
    code: 'DA',
    name: 'Data & Analytics',
    description: 'Data platforms, analytics, and business intelligence initiatives'
  },
  'Student Experience': {
    code: 'SE',
    name: 'Student Experience',
    description: 'Student-facing systems, services, and experience improvements'
  },
  'Online Learning': {
    code: 'OL',
    name: 'Online Learning',
    description: 'Digital learning platforms, tools, and online education delivery'
  },
  'Research & Innovation': {
    code: 'RI',
    name: 'Research & Innovation',
    description: 'Research computing, collaboration, and innovation platforms'
  },
  'Enterprise Systems': {
    code: 'ES',
    name: 'Enterprise Systems',
    description: 'Core administrative and business systems (Finance, HR, etc.)'
  },
  'Cyber Security Uplift': {
    code: 'CS',
    name: 'Cyber Security Uplift',
    description: 'Security improvements and compliance initiatives'
  },
  'Academic Quality Programme': {
    code: 'AQ',
    name: 'Academic Quality Programme',
    description: 'Academic quality, curriculum, and assessment systems'
  }
};

/**
 * Get portfolio code from portfolio name
 */
export function getPortfolioCode(portfolioName: string): string {
  const config = PORTFOLIO_CODES[portfolioName];
  if (config) {
    return config.code;
  }
  
  // Fallback: if portfolio not found, use first 2 letters uppercase
  return portfolioName.substring(0, 2).toUpperCase().replace(/[^A-Z]/g, '');
}

/**
 * Get all portfolio names
 */
export function getAllPortfolios(): string[] {
  return Object.keys(PORTFOLIO_CODES);
}

/**
 * Generate next business case ID for a portfolio
 */
export function generateBusinessCaseId(
  portfolioName: string,
  existingIds: string[],
  version: string = '1.0.0'
): string {
  const portfolioCode = getPortfolioCode(portfolioName);
  
  // Find all IDs for this portfolio
  const portfolioIds = existingIds.filter(id => 
    id.startsWith(`BC-${portfolioCode}-`)
  );
  
  // Extract sequence numbers
  const sequenceNumbers = portfolioIds
    .map(id => {
      const match = id.match(/BC-[A-Z]+-(\d+)-/);
      return match ? parseInt(match[1], 10) : 0;
    })
    .filter(num => !isNaN(num));
  
  // Get next sequence number
  const nextSequence = sequenceNumbers.length > 0 
    ? Math.max(...sequenceNumbers) + 1 
    : 1;
  
  // Format with leading zeros (3 digits)
  const formattedSequence = String(nextSequence).padStart(3, '0');
  
  return `BC-${portfolioCode}-${formattedSequence}-v${version}`;
}
