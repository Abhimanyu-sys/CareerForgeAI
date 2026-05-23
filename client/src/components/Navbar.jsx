import { Link } from "react-router-dom"

function Navbar() {
  const navLinks = [
    {
      id: 1,
      label: "Features",
      href: "/#features",
    },
    {
      id: 2,
      label: "Resume",
      href: "/resume",
    },
    {
      id: 3,
      label: "AI Tools",
      href: "/#ai-tools",
    },
  ]

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-6 py-4 backdrop-blur">
      <h2 className="text-xl font-bold tracking-tight">
        CareerForge AI
      </h2>

      <div className="flex items-center gap-6 text-sm text-slate-300">
        {navLinks.map((link) => {
          return (
            <Link
              key={link.id}
              to={link.href}
              className="cursor-pointer hover:text-white"
            >
              {link.label}
            </Link>
          )
        })}

        <button className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700">
          Login
        </button>
      </div>
    </nav>
  )
}

export default Navbar