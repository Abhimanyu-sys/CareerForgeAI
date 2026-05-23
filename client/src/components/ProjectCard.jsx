function ProjectCard({title, description, tag}){
    return(
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-blue-500">
            <p className="mb-4 text-sm font-semibold text-blue-400">
                {tag}
            </p>
            <h3 className="mb-3 text-xl font-bold">
                {title}
            </h3>
            <p className="text-sm leading-6 text-slate-300">
                {description}
            </p>
        </div>
    )
}
export default ProjectCard