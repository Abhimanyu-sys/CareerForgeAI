function Footer() {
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
    <footer className="border-t border-slate-800 px-6 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        <div>
          <h2 className="mb-3 text-xl font-bold">
            CareerForge AI
          </h2>

          <p className="max-w-xl text-sm leading-6 text-slate-300">
            AI-powered career preparation platform that helps students build
            stronger resumes, improve career content, and prepare for internships.
          </p>
        </div>

        <div className="md:justify-self-end">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Product
          </h3>

          <div className="flex flex-col gap-2 text-sm text-slate-300">
            {footerLinks.map((link) => {
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className="hover:text-white"
                >
                  {link.label}
                </a>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-slate-800 pt-6 text-sm text-slate-500">
        © 2026 CareerForge AI. Built for learning and internship preparation.
      </div>
    </footer>
  )
}

export default Footer