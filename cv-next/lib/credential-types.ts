export const CREDENTIAL_DOMAINS = [
  "AI & Agents",
  "Cloud Computing",
  "Cloud Administration",
  "Security & Governance",
  "Automation",
  "Data Science",
  "Agile & Project Management",
] as const;

export const CREDENTIAL_TYPES = [
  "Professional Certification",
  "Professional Badge",
  "Course Certificate",
  "Training Badge",
] as const;

export type CredentialDomain = (typeof CREDENTIAL_DOMAINS)[number];
export type CredentialType = (typeof CREDENTIAL_TYPES)[number];

export type Credential = {
  id: string;
  title: string;
  issuer?: string;
  provider: string;
  ecosystem?: string;
  issued?: string;
  credentialId?: string;
  examCode?: string;
  credentialType?: CredentialType;
  domains: CredentialDomain[];
  tags: string[];
  description?: string;
  skills?: string[];
  imageSrc?: string;
  plannedImageSrc?: string;
  verificationUrl?: string;
  documentUrl?: string;
  featured: boolean;
  notes?: string;
};
