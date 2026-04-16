import { useQuery } from "@tanstack/react-query";
import { api } from "../api/api";

export default function StateAccess({userId}:any){
    const {data:states=[]} = useQuery({
        queryKey:["states"],
        queryFn:async()=>(await api.get("/states")).data.data,
    });

    return(
        <div>
            {states.map((s:any)=>(
                <button key={s.id}>{s.name}</button>
            ))}
        </div>
    )
}