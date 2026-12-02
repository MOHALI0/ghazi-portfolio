export interface PortfolioIdentity {
  name: string;
  arabicName: string;
  monogram: string;
  headline: string;
  tagline: string;
  bio: string;
  university: string;
  degree: string;
  location: string;
  phone: string;
  linkedinUrl: string;
}

export interface CompetencyPillar {
  id: string;
  badge: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface TeamMember {
  name: string;
  arabicName: string;
  isOwner: boolean;
}

export interface DataSourceItem {
  title: string;
  detail: string;
}

export interface DataProcessingStep {
  step: string;
  title: string;
  detail: string;
}

export interface DepartmentView {
  role: string;
  focus: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  progress: string;
  status: string;
  detail: string;
}

export interface ScreenshotAsset {
  src: string;
  title: string;
  caption: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  arabicTitle: string;
  subtitle: string;
  liveDemoUrl: string;
  assetFolder: string;
  event: {
    name: string;
    arabicName: string;
    organizers: string;
    arabicOrganizers: string;
    year: string;
  };
  team: {
    name: string;
    arabicName: string;
    members: TeamMember[];
  };
  problem: string;
  solution: string;
  researchAlignment: string;
  dataSources: DataSourceItem[];
  dataProcessing: DataProcessingStep[];
  challengesAndNeeds: {
    challenge: string;
    futureNeed: string;
  };
  departmentViews: DepartmentView[];
  roadmap: RoadmapPhase[];
  techStack: string[];
  assets: {
    heroBanner: string;
    amadLogo: string;
    tuwaiqLogo: string;
    alinmaLogo: string;
    architectureDiagram: string;
    walkthroughVideo: string;
    screenshots: ScreenshotAsset[];
  };
}

export interface SubnetRule {
  vlan: string;
  cidr: string;
  policy: string;
}

export interface NetworkLab {
  id: string;
  category: string;
  badge: string;
  title: string;
  summary: string;
  diagram: string;
  assetRef: string;
  protocols: string[];
  subnets: SubnetRule[];
  cliSnippet: string[];
}

export interface EducationMilestone {
  period: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface PortfolioData {
  identity: PortfolioIdentity;
  competencyPillars: CompetencyPillar[];
  featuredProject: FeaturedProject;
  networkLabs: NetworkLab[];
  educationAndMilestones: EducationMilestone[];
}
