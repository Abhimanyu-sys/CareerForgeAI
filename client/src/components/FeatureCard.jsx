// function FeatureCard(props){
//     return(
//         <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-blue-500">
//             <h3 className="mb-3 text-xl font-bold">
//                 {props.title}</h3>
//             <p className="text-sm leading-6 text-slate-300">
//                 {props.description}</p>
//         </div>
//     )
// }
// export default FeatureCard

// both are correct , upper one is prop method and the lower one is destructing method


function FeatureCard({ title, description }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-blue-500">
      <h3 className="mb-3 text-xl font-bold">
        {title}
      </h3>

      <p className="text-sm leading-6 text-slate-300">
        {description}
      </p>
    </div>
  )
}

export default FeatureCard