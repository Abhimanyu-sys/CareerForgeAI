import { useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState("")
  const [analysis, setAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const isResumeEmpty = resumeText.trim() === ""

  async function handleAnalyze() {
    setIsLoading(true)
    setAnalysis(null)

    try {
  const response = await fetch("http://localhost:8000/analyze-resume", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      resumeText: resumeText,
    }),
  })

  const data = await response.json()

  setAnalysis(data)
 } catch (error) {
  console.log("Error:", error)
 } finally {
  setIsLoading(false)
 }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Resume Analyzer
          </p>

          <h1 className="mb-6 text-4xl font-bold">
            Analyze your resume with AI.
          </h1>

          <p className="mb-8 text-slate-300">
            Paste your resume content below. Later, this page will connect to
            backend and AI to generate improvement suggestions.
          </p>

          <textarea
            value={resumeText}
            onChange={(event) => {
              setResumeText(event.target.value)
            }}
            className="min-h-64 w-full rounded-2xl border border-slate-800 bg-slate-900 p-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
            placeholder="Paste your resume content here..."
          ></textarea>

          <p className="mt-3 text-sm text-slate-400">
            Characters: {resumeText.length}
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Words:{" "}
            {resumeText.trim() === ""
              ? 0
              : resumeText.trim().split(/\s+/).length}
          </p>

          <button
            onClick={handleAnalyze}
            disabled={isResumeEmpty || isLoading}
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
          >
            <div className="flex items-center gap-2">
              {isLoading && (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              )}

              <span>
                {isLoading ? "Analyzing..." : "Analyze Resume"}
              </span>
            </div>
          </button>

          {analysis && (
            <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <h2 className="mb-4 text-2xl font-bold">
                Resume Analysis Result
              </h2>

              <div className="mb-6">
                <p className="mb-2 text-sm font-semibold text-blue-400">
                  Resume Score
                </p>

                <p className="text-4xl font-bold">
                  {analysis.score}/100
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-3 font-semibold text-green-400">
                    Strengths
                  </h3>

                  <ul className="space-y-2 text-sm text-slate-300">
                    {analysis?.strengths?.map((item, index) => {
                      return (
                        <li key={index}>
                          • {item}
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-3 font-semibold text-yellow-400">
                    Improvements
                  </h3>

                  <ul className="space-y-2 text-sm text-slate-300">
                    {analysis?.improvements?.map((item, index) => {
                      return (
                        <li key={index}>
                          • {item}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ResumeAnalyzer