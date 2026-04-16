export default function TableHeader({columns, onSort}:any){
    return(
        <thead>
            <tr>
                <th>Select</th>
                {columns.map((col:any)=>(
                    <th key={col} onClick={()=> onSort(col)} className="cursor-pointer">{col}</th>
                ))}
            </tr>
        </thead>
    )
}