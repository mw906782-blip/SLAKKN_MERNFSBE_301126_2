const Child = ({title, children}) => {
    return(<>
    <div className="rounded-2xl bg-slate-50 border p-3 shadow-xl">
        <h2  className="text-xl font-bold mb-3">{title}</h2>
        <div className="text-gray-700 space-y-2">
            {children}
        </div>
    </div>
    </>)
}
export default Child