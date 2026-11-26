import { useParams } from 'react-router-dom'
import Shell from '../components/Shell'
import { isBackendConfigured, readEnv } from '../lib/env'

/**
 * Entry point for https://HOST/m/:token.
 * Phase 1 only proves that routing (including a hard refresh on this URL) works.
 * The token is intentionally never rendered or logged. Token resolution, password prompt,
 * media gallery and the 15-second reading timer arrive in Phases 5-7.
 */
export default function MessagePage() {
  const { token } = useParams<{ token: string }>()
  const configured = isBackendConfigured(readEnv())

  return (
    <Shell>
      <h1>Secure message</h1>
      <p>{token ? 'Your secret link was received.' : 'No link was provided.'}</p>
      <p className="muted">
        {configured
          ? 'Message viewing is not enabled in this build yet.'
          : 'This site is not connected to a backend yet, so the message cannot be opened.'}
      </p>
    </Shell>
  )
}
