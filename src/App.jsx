import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { UploadPage } from './pages/UploadPage'
import { FilePage } from './pages/FilePage'
import { Layout } from './components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<UploadPage />} />
          <Route path="/f/:token" element={<FilePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
