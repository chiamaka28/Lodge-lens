import { createFileRoute } from '@tanstack/react-router';
import LodgeDetails from '@/pages/LodgeDetails';

export const Route = createFileRoute('/_authenticated/lodges/$lodgeId')({
  component: LodgeDetails,
});
