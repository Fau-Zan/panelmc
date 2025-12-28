import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-gradient">⛏️ Minecraft Panel</div>
          <div className="space-x-3">
            <Link href="/login" className="btn-ghost">
              Login
            </Link>
            <Link href="/register" className="btn-primary">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="text-gradient">
                Control Your Minecraft
              </span>
              <br />
              <span className="text-foreground">Servers with Ease</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A modern, dark-themed management panel built for Minecraft administrators. 
              Start, stop, and manage your servers all in one place.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Link href="/register" className="btn-primary text-base px-8 py-3 glow">
              Get Started Free →
            </Link>
            <Link href="/login" className="btn-secondary text-base px-8 py-3">
              Sign In
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          {[
            {
              icon: '⚙️',
              title: 'Server Management',
              desc: 'Start, stop, and restart servers with a single click.',
            },
            {
              icon: '👥',
              title: 'Player Control',
              desc: 'Manage whitelist, bans, and player permissions easily.',
            },
            {
              icon: '📊',
              title: 'Real-time Monitoring',
              desc: 'Monitor server status, CPU, memory, and player activity.',
            },
            {
              icon: '📝',
              title: 'Console Access',
              desc: 'Execute server commands with real-time output logs.',
            },
            {
              icon: '💾',
              title: 'File Manager',
              desc: 'Edit server config files and manage plugins easily.',
            },
            {
              icon: '🔐',
              title: 'Secure Auth',
              desc: 'JWT-based authentication with role-based access control.',
            },
          ].map((feature, idx) => (
            <div 
              key={idx}
              className="card group hover:border-primary/50 transition-smooth"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-smooth">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-6 mt-20">
          {[
            { label: 'Servers', value: '∞' },
            { label: 'Players', value: '∞' },
            { label: 'Uptime', value: '99%' },
          ].map((stat, idx) => (
            <div key={idx} className="card text-center">
              <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-20 text-center">
          <p className="text-muted-foreground mb-6">
            Ready to manage your servers like a pro?
          </p>
          <Link href="/register" className="btn-primary text-lg px-8 py-3 inline-block glow">
            Start Building →
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-muted-foreground">
          <p>⛏️ Minecraft Panel © 2025 | Built with Next.js & NestJS</p>
        </div>
      </footer>
    </main>
  )
}
