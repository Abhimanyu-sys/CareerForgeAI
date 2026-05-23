function StatCard({value, label, description}){
    return(
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-center transition hover:-translate-y-1 hover:border-blue-500">
            <h3 className="className="mb-2 text-4xl font-bold text-blue-400>
                {value}
            </h3>
            <p className="mb-2 font-semiboldt text-white">
                {label}
            </p>
            <p className="text-sm leading-6 text-slate-300"> 
                {description}
            </p>
        </div>
    )
}
export default StatCard