import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <div>
      <h3 className='text-black'>Welcome to the Home Page!</h3>
    </div>
  );
}
