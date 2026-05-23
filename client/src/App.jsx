import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/home"
import ResumeAnalyzer from "./pages/ResumeAnalyzer"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<ResumeAnalyzer />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App