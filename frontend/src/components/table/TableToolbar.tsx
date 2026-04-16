export default function TableToolbar({onSearch, onExport}:any){
    return(
        <div className="flex justify-between mb-2">
            <input placeholder="Search..." onChange={(e)=>onSearch(e.target.value)} className="border p-2" />
            <button onClick={onExport} className="bg-blue-500 text-white px-3 py-1">Export CSV</button>
        </div>
    )
}