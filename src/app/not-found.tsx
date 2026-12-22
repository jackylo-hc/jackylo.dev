import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <div className="w-full h-1 bg-linear-to-r from-themeBlue via-themeLightBlue to-themeWhite" />
      <main className="max-w-2xl mx-auto px-6 py-6 mt-4 md:px-4">
        <div className="border border-themeLightBlue bg-themeSurface rounded-3xl p-8 text-center">
          <h1 className="text-2xl font-bold text-themeBlue mb-2">Page not found</h1>
          <p className="mb-6">The page you are looking for does not exist or has moved.</p>
          <Link href="/" className="text-themeOrange font-bold underline underline-offset-4">
            Back to homepage
          </Link>
        </div>
      </main>
    </>
  )
}
