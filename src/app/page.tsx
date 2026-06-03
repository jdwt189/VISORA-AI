import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-3xl text-center space-y-8">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          VisionScript <span className="text-primary-600">AI</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Transform your scripts and prompts into stunning AI-generated videos.
          Create professional content at scale.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/generate"
            className="rounded-lg bg-primary-600 px-6 py-3 text-white font-semibold hover:bg-primary-700 transition-colors"
          >
            Start Creating
          </Link>
          <Link
            href="/pricing"
            className="rounded-lg border border-gray-300 dark:border-gray-700 px-6 py-3 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            View Pricing
          </Link>
        </div>
        <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-2">
            <h3 className="font-semibold text-lg">Write Your Script</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Type or paste your script. Describe the visuals you want.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-2">
            <h3 className="font-semibold text-lg">AI Generates Video</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Our AI processes your text and creates a professional video.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-2">
            <h3 className="font-semibold text-lg">Publish & Share</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Download, share, or schedule your video content directly.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
