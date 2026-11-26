import Shell from '../components/Shell'
import { isBackendConfigured, readEnv } from '../lib/env'

export default function HomePage() {
  const configured = isBackendConfigured(readEnv())
  return (
    <Shell>
      <h1>Secret Message</h1>
      <p>
        You need a secret link to open a message. Ask the sender to share it with you; no account or app is
        required to read it.
      </p>
      <p className="muted">Backend: {configured ? 'configured' : 'not configured'}</p>
    </Shell>
  )
}
