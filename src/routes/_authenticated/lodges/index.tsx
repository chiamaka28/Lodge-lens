import { createFileRoute } from '@tanstack/react-router';
import LodgePage from '@/pages/LodgePage';

export const Route = createFileRoute('/_authenticated/lodges/')({
  component: LodgePage,
});
