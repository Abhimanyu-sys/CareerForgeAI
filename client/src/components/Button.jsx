function Button({text, variant}){
    const buttonStyle = 
    variant === "secondary"
      ? "rounded-xl border border-slate-600 px-6 py-3 font-semibold text-white hover:bg-slate-800"
      : "rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
    return(
        <button className={buttonStyle}>
            {text}
        </button>
    )
}
export default Button