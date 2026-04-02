import { strapiPost } from './client';
import type { LeadSubmission } from '@/types';

export async function submitLead(data: Omit<LeadSubmission, 'id' | 'status' | 'createdAt'>) {
  return strapiPost('/api/lead-submissions', {
    ...data,
    status: 'new',
  });
}
