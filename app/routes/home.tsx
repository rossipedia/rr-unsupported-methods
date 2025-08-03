import { data } from 'react-router';
import type { Route } from './+types/home';

export function loader() {
  return { name: 'React Router' };
}

export function action({ request }: Route.ActionArgs) {
  if (request.method === 'POST') {
    return data({
      result: 'success' as const,
    });
  } else {
    return data(
      { result: 'error' as const, message: 'unsupported' },
      { status: 418 }
    );
  }
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <div className="text-center p-4">
      <h1 className="text-2xl">Hello, {loaderData.name}</h1>
      <a
        className="block mt-2 text-blue-500 underline hover:text-blue-600"
        href="https://reactrouter.com/docs"
      >
        React Router Docs
      </a>
    </div>
  );
}
