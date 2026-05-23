import Navbar from "../components/Navbar"
import FeatureCard from "../components/FeatureCard"
import Button from "../components/Button"
import ProjectCard from "../components/ProjectCard"
import StatCard from "../components/StatCard"
import Footer from "../components/Footer"

function Home() {
  const stats = [
    {
      id: 1,
      value: "3+",
      label: "AI Career Tools",
      description:
        "Resume analysis, cover letter generation, and interview preparation.",
    },
    {
      id: 2,
      value: "Resume",
      label: "Focused Builder",
      description:
        "Designed to help students present skills, projects, and experience clearly.",
    },
    {
      id: 3,
      value: "Internship",
      label: "Preparation Support",
      description:
        "Helps users prepare stronger answers and career content for applications.",
    },
  ]

  const tools = [
    {
      id: 1,
      tag: "Resume Intelligence",
      title: "AI Resume Analyzer",
      description:
        "Upload or write resume content and get smart suggestions to improve clarity, impact, and professionalism.",
    },
    {
      id: 2,
      tag: "Career Writing",
      title: "Cover Letter Generator",
      description:
        "Generate personalized cover letters based on your role, skills, projects, and internship goals.",
    },
    {
      id: 3,
      tag: "Interview Practice",
      title: "AI Interview Coach",
      description:
        "Practice role-based interview questions and learn how to explain your projects confidently.",
    },
  ]

  const features = [
    {
      id: 1,
      title: "AI Resume Builder",
      description:
        "Create stronger resumes with AI-powered suggestions, clean formatting, and professional bullet points.",
    },
    {
      id: 2,
      title: "Internship Preparation",
      description:
        "Prepare for paid internships with role-based guidance, project explanations, and interview-ready content.",
    },
    {
      id: 3,
      title: "Career Content Generator",
      description:
        "Generate cover letters, LinkedIn summaries, and project descriptions that sound clear and professional.",
    },
  ]

    const footerLinks = [
    {
        id: 1,
        label: "Features",
        href: "#features",
    },
    {
        id: 2,
        label: "AI Tools",
        href: "#ai-tools",
    },
    {
        id: 3,
        label: "Resume Builder",
        href: "#resume",
    },
   ]

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="flex min-h-[80vh] items-center justify-center px-6 text-center">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            AI Career Platform
          </p>

          <h1 className="mb-6 text-5xl font-bold leading-tight">
            Build a stronger resume and prepare with AI.
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-300">
            CareerForge AI helps students create resumes, improve career content,
            and prepare smarter for opportunities.
          </p>

          <div className="flex justify-center gap-4">
            <Button text="Start Building" />
            <Button text="Explore Features" variant="secondary" />
          </div>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {stats.map((stat) => {
            return (
              <StatCard
                key={stat.id}
                value={stat.value}
                label={stat.label}
                description={stat.description}
              />
            )
          })}
        </div>
      </section>

      <section id="features" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold">
            What CareerForge AI helps you do
          </h2>

          <p className="mx-auto mb-12 max-w-2xl text-center text-slate-300">
            Build career tools that help you prepare better, present yourself
            better, and apply with more confidence.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              return (
                <FeatureCard
                  key={feature.id}
                  title={feature.title}
                  description={feature.description}
                />
              )
            })}
          </div>
        </div>
      </section>

      <section id="ai-tools" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              AI Tools Preview
            </p>

            <h2 className="mb-4 text-3xl font-bold">
              Tools that make your internship preparation stronger.
            </h2>

            <p className="text-slate-300">
              These tools will later connect with AI APIs and backend logic to
              give real-time career guidance.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {tools.map((tool) => {
              return (
                <ProjectCard
                  key={tool.id}
                  tag={tool.tag}
                  title={tool.title}
                  description={tool.description}
                />
              )
            })}
          </div>
        </div>
      </section>

      <Footer />

    </div>
  )
}

export default Home