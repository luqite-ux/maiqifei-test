import Link from "next/link"

type Props = {
  searchParams: Promise<{ error?: string; reason?: string }>
}

export default async function AdminLoginPage({ searchParams }: Props) {
  const { error, reason } = await searchParams
  const message =
    error ||
    (reason === "unauthorized"
      ? "Please sign in to continue."
      : "")

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f2ede4] px-4">
      <div className="w-full max-w-md border border-[#e0d5c4] bg-[#faf7f2] p-8 shadow-xl">
        <Link href="/" className="mb-8 block text-center">
          <span className="font-serif text-3xl italic text-[#b8975a]">
            EVA&apos;S TEMPT
          </span>
        </Link>
        <p className="eyebrow text-center">Customer Administration</p>
        <h1 className="mb-8 mt-3 text-center font-serif text-4xl">
          Sign In
        </h1>
        {message && (
          <p
            className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            {message}
          </p>
        )}
        <form action="/api/auth/login" method="post" className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-semibold uppercase tracking-widest text-[#8a7d6b]"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full border border-[#e0d5c4] bg-white px-4 py-3 outline-none focus:border-[#b8975a]"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-xs font-semibold uppercase tracking-widest text-[#8a7d6b]"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full border border-[#e0d5c4] bg-white px-4 py-3 outline-none focus:border-[#b8975a]"
            />
          </div>
          <button type="submit" className="btn-gold w-full">
            Sign In
          </button>
        </form>
      </div>
    </main>
  )
}
