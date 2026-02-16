import { Routes, Route } from 'react-router'
import Layout from '@/components/Layout'
import Overview from '@/pages/Overview'
import DocsList from '@/pages/DocsList'
import DocDetail from '@/pages/DocDetail'
import Prompt from '@/pages/Prompt'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Overview />} />
        <Route path="docs" element={<DocsList />} />
        <Route path="docs/:id" element={<DocDetail />} />
        <Route path="prompt" element={<Prompt />} />
      </Route>
    </Routes>
  )
}
