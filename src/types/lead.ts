export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'closed';
export type LeadSource = 'homepage' | 'school-page' | 'blog' | 'service-page' | 'contact' | 'tool';

export interface LeadSubmission {
  id?: number;
  fullName: string;
  phone: string;
  email?: string;
  desiredService?: string;
  desiredSchool?: string;
  currentGPA?: number;
  message?: string;
  source: LeadSource;
  sourcePage?: string;
  status?: LeadStatus;
  createdAt?: string;
}
