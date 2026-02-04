import { useEffect, useMemo, useState } from 'react'
import clsx from 'clsx'
import {
  Activity,
  GitBranch,
  KeyRound,
  LogOut,
  Moon,
  Sun,
  Timer,
  Wallet,
} from 'lucide-react'
import {
  connections,
  crons,
  missingTools,
  projects,
  security,
  skills,
  subAgents,
  systemHealth,
  usage,
} from './mock'

const PASSWORD = 'IWThalassa4!'

type Theme = 'dark' | 'light'

function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const saved = (localStorage.getItem('mc_theme') as Theme | null) ?? 'dark'
    setTheme(saved)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('mc_theme', theme)
  }, [theme])

  return { theme, setTheme }
}

function ThemeToggle({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="inline-flex items-center gap-2 rounded-full border border-border/10 bg-card/70 px-3 py-2 text-sm text-fg hover:opacity-90 transition"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
      <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}

function Tag({ tone, children }: { tone: 'good' | 'warn' | 'bad' | 'neutral'; children: React.ReactNode }) {
  return (
    <span
      className={clsx(
        'tag',
        tone === 'good' && 'border-good/25 bg-good/10 text-good',
        tone === 'warn' && 'border-warn/30 bg-warn/10 text-warn',
        tone === 'bad' && 'border-bad/30 bg-bad/10 text-bad',
        tone === 'neutral' && 'text-muted/70'
      )}
    >
      {children}
    </span>
  )
}

function Column({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-border/10 bg-card/60 p-4 backdrop-blur-xl">
      <header className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-border/10 bg-white/20 dark:bg-black/10">
            {icon}
          </span>
          <h2 className="text-sm font-semibold tracking-wide text-fg">{title}</h2>
        </div>
      </header>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="kanban-card rounded-2xl border border-border/10 bg-white/60 p-4 dark:bg-black/10">{children}</div>
}

function Login({ onOk }: { onOk: () => void }) {
  const { theme, setTheme } = useTheme()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <div className="text-xs tracking-[0.32em] text-muted/70">MISSION CONTROL</div>
          <h1 className="mt-2 text-2xl font-semibold">Login</h1>
        </div>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>

      <div className="kanban-card rounded-3xl border border-border/10 bg-card/70 p-6 backdrop-blur-xl">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (password === PASSWORD) {
              localStorage.setItem('mc_auth', '1')
              onOk()
            } else {
              setError('Mot de passe incorrect.')
            }
          }}
          className="space-y-4"
        >
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError(null)
            }}
            className="w-full rounded-2xl border border-border/10 bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-accent/50"
            placeholder="Passphrase"
            autoFocus
          />
          {error ? <div className="rounded-2xl border border-bad/30 bg-bad/10 px-4 py-3 text-sm">{error}</div> : null}
          <button className="w-full rounded-2xl bg-fg px-4 py-3 text-sm font-semibold text-bg hover:opacity-90">Enter</button>
        </form>
        <div className="mt-4 text-xs text-muted/60">v4 • Kanban board layout</div>
      </div>
    </div>
  )
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { theme, setTheme } = useTheme()

  return (
    <div className="mx-auto min-h-dvh max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs tracking-[0.35em] text-muted/70">MISSION CONTROL</div>
          <h1 className="mt-2 text-3xl font-semibold">Mission Board</h1>
          <p className="mt-2 max-w-xl text-sm text-muted/70">A board-first layout (signal → action → automation → cost).</p>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <button
            className="inline-flex items-center gap-2 rounded-full border border-border/10 bg-card/70 px-3 py-2 text-sm hover:opacity-90"
            onClick={onLogout}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Column title="Signals" icon={<Activity size={16} />}>
            <Card>
              <div className="text-xs text-muted/70">Uptime</div>
              <div className="mt-1 text-xl font-semibold">{systemHealth.uptime}</div>
            </Card>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted/70">Recent errors</div>
                  <div className="mt-1 text-xl font-semibold">{systemHealth.recentErrors}</div>
                </div>
                <Tag tone={systemHealth.recentErrors === 0 ? 'good' : 'warn'}>{systemHealth.recentErrors === 0 ? 'clean' : 'watch'}</Tag>
              </div>
            </Card>
            <Card>
              <div className="text-xs text-muted/70">APIs</div>
              <div className="mt-3 space-y-2">
                {systemHealth.apiStatus.map((a) => (
                  <div key={a.name} className="flex items-center justify-between text-sm">
                    <span className="text-muted/70">{a.name}</span>
                    <Tag tone={a.status === 'ok' ? 'good' : 'warn'}>{a.status.toUpperCase()}</Tag>
                  </div>
                ))}
              </div>
            </Card>
          </Column>
        </div>

        <div className="lg:col-span-3">
          <Column title="Work" icon={<GitBranch size={16} />}>
            {projects.map((p) => (
              <Card key={p.name}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div className="mt-1 text-xs text-muted/70">Updated {p.updated}</div>
                  </div>
                  <Tag tone={p.status === 'done' ? 'good' : p.status === 'blocked' ? 'bad' : 'neutral'}>{p.status}</Tag>
                </div>
              </Card>
            ))}
            <Card>
              <div className="text-xs text-muted/70">Sub-agents</div>
              <div className="mt-3 space-y-2">
                {subAgents.map((a) => (
                  <div key={a.id} className="rounded-xl border border-border/10 bg-white/40 px-3 py-2 text-sm dark:bg-black/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted/70">{a.id}</span>
                      <span className="text-xs text-muted/70">{a.when}</span>
                    </div>
                    <div className="mt-1 font-semibold">{a.task}</div>
                    <div className="mt-1 text-xs text-muted/70">{a.result}</div>
                  </div>
                ))}
              </div>
            </Card>
          </Column>
        </div>

        <div className="lg:col-span-3">
          <Column title="Automation" icon={<Timer size={16} />}>
            <Card>
              <div className="text-xs text-muted/70">Crons</div>
              <div className="mt-3 space-y-2">
                {crons.map((c) => (
                  <div key={c.name} className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold">{c.name}</div>
                      <div className="mt-0.5 text-xs text-muted/70">{c.schedule}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-muted/60">next</div>
                      <div className="text-sm font-medium">{c.next}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <div className="text-xs text-muted/70">Skills</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <Tag key={s.name} tone={s.status === 'ok' ? 'good' : s.status === 'warn' ? 'warn' : 'bad'}>
                    {s.name}
                  </Tag>
                ))}
              </div>
            </Card>
          </Column>
        </div>

        <div className="lg:col-span-3">
          <Column title="Cost" icon={<Wallet size={16} />}>
            <Card>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs text-muted/70">Tokens (24h)</div>
                  <div className="mt-1 text-xl font-semibold">{usage.tokens24h.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-xs text-muted/70">Cost (24h)</div>
                  <div className="mt-1 text-xl font-semibold">${usage.cost24h.toFixed(2)}</div>
                </div>
              </div>
            </Card>
            <Card>
              <div className="text-xs text-muted/70">Connections</div>
              <div className="mt-3 space-y-2">
                {connections.map((c) => (
                  <div key={c.name} className="flex items-start justify-between gap-3 text-sm">
                    <div>
                      <div className="font-semibold">{c.name}</div>
                      <div className="mt-0.5 text-xs text-muted/70">{c.note}</div>
                    </div>
                    <Tag tone={c.status === 'connected' ? 'good' : c.status === 'degraded' ? 'warn' : 'bad'}>
                      {c.status}
                    </Tag>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <div className="text-xs text-muted/70">Manques</div>
              <div className="mt-3 space-y-2">
                {missingTools.map((m) => (
                  <div key={m.name} className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{m.name}</span>
                    <Tag tone="neutral">todo</Tag>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <div className="text-xs text-muted/70">Theme</div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm">{theme}</span>
                <ThemeToggle theme={theme} setTheme={setTheme} />
              </div>
            </Card>
          </Column>
        </div>

        <div className="lg:col-span-12">
          <Column title="Sécurité (CRITIQUE)" icon={<KeyRound size={16} />}>
            <Card>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs text-muted/70">Score de sécurité global</div>
                  <div className="mt-1 text-3xl font-semibold">{security.score}</div>
                </div>
                <Tag tone={security.score >= 85 ? 'good' : security.score >= 70 ? 'warn' : 'bad'}>
                  {security.score >= 85 ? 'STRONG' : security.score >= 70 ? 'WATCH' : 'RISK'}
                </Tag>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-fg/10">
                <div
                  className={clsx(
                    'h-full rounded-full',
                    security.score >= 85 ? 'bg-good' : security.score >= 70 ? 'bg-warn' : 'bg-bad'
                  )}
                  style={{ width: `${security.score}%` }}
                />
              </div>
            </Card>

            <Card>
              <div className="text-xs text-muted/70">Alertes de sécurité</div>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                {security.alerts.map((a) => (
                  <div key={a.title} className="rounded-2xl border border-border/10 bg-white/40 px-3 py-3 dark:bg-black/10">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold">{a.title}</div>
                      <Tag tone={a.severity === 'high' ? 'bad' : a.severity === 'med' ? 'warn' : 'neutral'}>
                        {a.severity}
                      </Tag>
                    </div>
                    <div className="mt-1 text-xs text-muted/70">{a.note}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="text-xs text-muted/70">Status des clés API</div>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                {security.apiKeys.map((k) => (
                  <div key={k.name} className="rounded-2xl border border-border/10 bg-white/40 px-3 py-3 dark:bg-black/10">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">{k.name}</div>
                        <div className="mt-1 text-xs text-muted/70">{k.note}</div>
                      </div>
                      <Tag tone={k.status === 'ok' ? 'good' : k.status === 'warn' ? 'warn' : 'bad'}>
                        {k.status}
                      </Tag>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="text-xs text-muted/70">Derniers accès / tentatives</div>
              <div className="mt-3 space-y-2">
                {security.access.map((x) => (
                  <div key={`${x.when}-${x.ip}-${x.action}`} className="flex items-center justify-between text-sm">
                    <span className="text-muted/70">{x.when} • {x.ip}</span>
                    <span className={clsx('font-semibold', x.result === 'success' ? 'text-good' : 'text-bad')}>
                      {x.action}:{x.result}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="text-xs text-muted/70">Recommandations</div>
              <ul className="mt-3 space-y-1 text-sm text-muted/70">
                {security.recommendations.map((r) => (
                  <li key={r}>• {r}</li>
                ))}
              </ul>
            </Card>
          </Column>
        </div>
      </div>

      <div className="mt-8 text-xs text-muted/60">v4 • Kanban / mission board</div>
    </div>
  )
}

function App() {
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    setAuthed(localStorage.getItem('mc_auth') === '1')
  }, [])

  const view = useMemo(() => {
    if (!authed) return <Login onOk={() => setAuthed(true)} />
    return (
      <Dashboard
        onLogout={() => {
          localStorage.removeItem('mc_auth')
          setAuthed(false)
        }}
      />
    )
  }, [authed])

  return view
}

export default App
