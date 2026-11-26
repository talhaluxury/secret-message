import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import MessagePage from './pages/MessagePage'
import StatusPage from './pages/StatusPage'

/**
 * Route table. "/m/:token" is the secret-link entry point.
 * Password, privacy and terms routes are added in later phases together with their real content.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/m/:token" element={<MessagePage />} />
      <Route path="/expired" element={<StatusPage kind="expired" />} />
      <Route path="/invalid" element={<StatusPage kind="invalid" />} />
      <Route path="/disabled" element={<StatusPage kind="disabled" />} />
      <Route path="*" element={<StatusPage kind="invalid" />} />
    </Routes>
  )
}
