import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-black px-4 text-coconut">
      <div className="grain" aria-hidden />
      <div className="max-w-md text-center relative">
        <p className="eyebrow mb-6">Lost in the Mist</p>
        <h1 className="headline text-7xl md:text-9xl mb-6">404</h1>
        <p className="text-tea-beige/60 mb-8 leading-relaxed">
          The path you sought has drifted into the morning fog. Allow us to guide you back.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-3 px-7 py-3 border border-cinnamon/40 text-cinnamon rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-cinnamon hover:text-warm-black transition-all"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-black px-4 text-coconut">
      <div className="grain" aria-hidden />
      <div className="max-w-md text-center">
        <p className="eyebrow mb-6">A Pause in the Pour</p>
        <h1 className="headline text-4xl md:text-5xl mb-6">Something has stilled the moment.</h1>
        <p className="text-tea-beige/60 mb-8 text-sm">
          We've noted the disturbance. You may try again or return to the entrance.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="px-7 py-3 bg-cinnamon text-warm-black rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-cinnamon/90 transition"
          >
            Try Again
          </button>
          <a
            href="/"
            className="px-7 py-3 border border-border rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-card transition"
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
