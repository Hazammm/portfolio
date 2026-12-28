import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-page px-6 text-center">
      <div>
        <p className="text-6xl font-bold text-brand">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-ink">This Page Doesn’t Exist</h1>
        <p className="mt-2 text-muted">The link may be broken, or the page may have moved.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-brand px-6 py-3 font-semibold text-white dark:text-[#0f172a]"
        >
          Go to the Homepage
        </Link>
      </div>
    </main>
  );
}
