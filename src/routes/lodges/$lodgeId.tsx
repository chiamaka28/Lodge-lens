import { createFileRoute } from '@tanstack/react-router';
import LodgeDetails from '@/pages/LodgeDetails';

export const Route = createFileRoute('/lodges/$lodgeId')({
  component: LodgeDetails,
});
