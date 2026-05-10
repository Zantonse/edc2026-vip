interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div
      className="min-h-screen bg-bg-deep text-white"
      style={{
        paddingTop: 'var(--safe-top)',
        paddingBottom: 'var(--safe-bottom)',
      }}
    >
      <div className="max-w-md mx-auto min-h-screen">
        {children}
      </div>
    </div>
  )
}
