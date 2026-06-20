import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-primary flex flex-col">
      <header className="w-full bg-white/60 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center text-white font-bold">JB</div>
            <div className="text-lg font-semibold">JuaBase</div>
          </div>

          <nav className="flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm text-white bg-primary rounded-md hover:opacity-90">Log in</Link>
            <Link to="/signup" className="px-4 py-2 text-sm bg-accent text-white rounded-md hover:bg-hover">Get Started</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-6 py-16 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">JuaBase — Your Organization’s AI Memory</h1>
            <p className="mt-4 text-lg text-gray-600">Ask questions. Get answers from your company knowledge instantly.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/signup" className="btn btn-primary">Get Started</Link>
              <Link to="/login" className="btn btn-ghost">Login</Link>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="card p-6 hover:shadow-lg transition">
                <div className="text-sm font-semibold text-primary">Instant answers</div>
                <div className="mt-3 text-sm text-gray-600">Search across docs, chat logs, and code without switching apps.</div>
              </div>
              <div className="card p-6 hover:shadow-lg transition">
                <div className="text-sm font-semibold text-primary">Secure & private</div>
                <div className="mt-3 text-sm text-gray-600">All data stays within your workspace for demo purposes.</div>
              </div>
              <div className="card p-6 hover:shadow-lg transition">
                <div className="text-sm font-semibold text-primary">Fast setup</div>
                <div className="mt-3 text-sm text-gray-600">Upload a few documents and start asking questions.</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="card p-6 shadow-lg">
              <div className="h-64 bg-gradient-to-br from-white to-gray-50 rounded-lg flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <div className="text-xl font-medium">Kuzana Brain</div>
                  <div className="mt-2 text-sm">AI chat demo UI preview</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <h3 className="text-2xl font-semibold">The problem</h3>
              <p className="mt-4 text-gray-600">Knowledge at modern companies is scattered across many places — Slack channels, Google Docs, WhatsApp threads, GitLab issues, emails, and more. Finding context is slow and costly.</p>
              <ul className="mt-4 space-y-2 text-gray-600">
                <li>• Context gets lost between tools and conversations.</li>
                <li>• New hires struggle to find answers quickly.</li>
                <li>• Important decisions lack traceable rationale.</li>
              </ul>
            </div>

            <div className="card p-6">
              <h4 className="font-semibold">Where knowledge lives</h4>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-600">
                <div className="p-3 border border-border rounded">Slack</div>
                <div className="p-3 border border-border rounded">Google Docs</div>
                <div className="p-3 border border-border rounded">WhatsApp</div>
                <div className="p-3 border border-border rounded">GitLab</div>
                <div className="p-3 border border-border rounded">Emails</div>
                <div className="p-3 border border-border rounded">Confluence</div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-12 bg-white border-t border-border">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold">The solution</h3>
            <p className="mt-4 text-gray-600">Ask questions in natural language and JuaBase returns answers synthesized from your internal knowledge. Summaries, step-by-step guidance, and references are provided instantly.</p>
          </div>

          <div className="mt-10 max-w-5xl mx-auto grid gap-6 sm:grid-cols-3">
            <div className="card p-6">
              <div className="text-sm font-semibold">Natural language queries</div>
              <div className="mt-2 text-sm text-gray-600">Ask how to onboard a team, find past decisions, or get a summary.</div>
            </div>
            <div className="card p-6">
              <div className="text-sm font-semibold">Contextual answers</div>
              <div className="mt-2 text-sm text-gray-600">Answers include references to source documents and chat threads.</div>
            </div>
            <div className="card p-6">
              <div className="text-sm font-semibold">Export & share</div>
              <div className="mt-2 text-sm text-gray-600">Copy answers to notes or share them with team channels.</div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-semibold">How it works</h3>
            <p className="mt-3 text-gray-600">A simple three-step workflow to surface your company's knowledge.</p>
          </div>

          <div className="mt-8 max-w-4xl mx-auto grid gap-6 sm:grid-cols-3">
            <div className="card p-6 text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white mx-auto">1</div>
              <div className="mt-3 font-semibold">Upload docs</div>
              <div className="mt-2 text-sm text-gray-600">Bring PDFs, docs, and export chat logs.</div>
            </div>
            <div className="card p-6 text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white mx-auto">2</div>
              <div className="mt-3 font-semibold">AI indexes knowledge</div>
              <div className="mt-2 text-sm text-gray-600">Automatic indexing and semantic search make content searchable.</div>
            </div>
            <div className="card p-6 text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white mx-auto">3</div>
              <div className="mt-3 font-semibold">Ask questions</div>
              <div className="mt-2 text-sm text-gray-600">Use the chat to get concise answers with sources.</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold">JB</div>
            <div className="text-sm">JuaBase — Kuzana Brain</div>
          </div>
          <div className="text-sm text-gray-600">© {new Date().getFullYear()} JuaBase — Demo project. No backend — demo only.</div>
        </div>
      </footer>
    </div>
  )
}
