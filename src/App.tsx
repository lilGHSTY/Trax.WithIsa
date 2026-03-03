function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 to-slate-800 text-white">
      <main className="container mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <a href="https://withisa.com" className="text-violet-400 hover:text-violet-300 text-sm mb-4 inline-block">
            &larr; WithIsa.com
          </a>

          <h1 className="text-5xl font-bold mb-6">
            <span className="text-violet-400">Trax</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            E-commerce. Coming soon.
          </p>

          <div className="flex gap-4">
            <a
              href="https://withisa.com"
              className="px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-medium transition"
            >
              Back to Main Site
            </a>
            <a
              href="https://data.withisa.com"
              className="px-6 py-3 border border-slate-600 hover:border-slate-500 rounded-lg font-medium transition"
            >
              Data Consulting
            </a>
          </div>
        </div>
      </main>

      <footer className="absolute bottom-0 w-full py-6 text-center text-slate-500">
        <p>&copy; 2026 Isa Gray</p>
      </footer>
    </div>
  )
}

export default App
