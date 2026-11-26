import Shell from '../components/Shell'

type Kind = 'expired' | 'invalid' | 'disabled'

const COPY: Record<Kind, { title: string; body: string }> = {
  expired: {
    title: 'This link has expired',
    body: 'The sender set a time limit and it has passed. Ask them to send a new link.',
  },
  invalid: {
    title: 'Link not found',
    body: 'This link is not valid. Check that you copied the whole link, or ask the sender to share it again.',
  },
  disabled: {
    title: 'This link was turned off',
    body: 'The sender disabled this link, so the message can no longer be opened.',
  },
}

export default function StatusPage({ kind }: { kind: Kind }) {
  const { title, body } = COPY[kind]
  return (
    <Shell>
      <h1>{title}</h1>
      <p>{body}</p>
    </Shell>
  )
}
