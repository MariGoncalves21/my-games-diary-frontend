import { useState } from "react"

type CoverProps ={
    url:string
}
export function Cover({ url }:CoverProps){
    const [failed, setFailed] = useState(false)
    if(!url || failed){
        return <div className=" grid h-full place-items-center bg-slate-800 text-xs text-slate-300">Sem capa</div>
    }
    return(
        <img 
        src={url} 
        alt=""
        className="h-full w-full object-cover"
        onError={()=>setFailed(true)} 
        />
    )
}