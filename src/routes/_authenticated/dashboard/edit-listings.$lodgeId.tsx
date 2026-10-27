import { createFileRoute } from '@tanstack/react-router';
import AddLodge from '@/components/dashboard/add-lodge';

export const Route = createFileRoute('/_authenticated/dashboard/edit-listings/$lodgeId')({
  component: EditLodgePage,
});

function EditLodgePage() {
  const { lodgeId } = Route.useParams();

  return <AddLodge lodgeId={Number(lodgeId)} />;
}
