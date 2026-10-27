import { createFileRoute } from '@tanstack/react-router';
import AreasAmenities from '@/components/admin/areas-amenities';

export const Route = createFileRoute('/_authenticated/admin/areas')({
  component: AreasAmenities,
});
