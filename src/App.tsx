import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { LibraryPage } from '@/pages/LibraryPage'
import { AnalyticsPage } from '@/pages/AnalyticsPage'

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="px-8 py-6">
      <h1 className="font-display text-2xl font-bold text-ink-900">{title}</h1>
      <p className="text-ink-500 mt-2 text-sm">Незабаром...</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<LibraryPage />} />
          <Route path="/search" element={<PlaceholderPage title="Розширений пошук" />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/settings" element={<PlaceholderPage title="Налаштування" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
