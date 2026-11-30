import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { useListsData } from "../hooks/useListsData";
import { ListCard } from "../components/ListCard";
import { ListDialog } from "../components/ListDialog";
import { createList } from "../api/listApi";

export function ListsPage(){
    const [creating, setCreating] = useState(false)
    const {error,lists,loading,reload} = useListsData()   
    return(
        <div className="space-y-5">
            <header className="flex items-center justify-between gap-4 ">
                <div>
                    <h1 className="text-3xl font-semibold">Listas</h1>
                    {!loading && !error && <p>{lists.length} listas · organize seus jogos</p>}
                </div>
                <button
                disabled={loading}
                onClick={()=>setCreating(true)}
                type="button" 
                className="rounded-lg bg-yellow-400 px-3 py-2 font-semibold text-slate-950 disabled:opacity-50">
                    <PlusIcon/>
                    Nova Lista
                </button>
            </header>
            {loading && <p role="status"> Carregando listas...</p>}
            {error && (
                <div>
                    <p role="alert">{error}</p>
                    <button type="button" onClick={reload}>Tentar novamente</button>
                </div>
            )}
            {!loading && !error && lists.length === 0 && <p>Nenhuma lista criada</p>}
            {!loading && !error &&(
                <div className=" grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {lists.map(({list,games})=><ListCard key={list.id} games={games} list={list}/>)}
                </div>
            )}
           {creating &&(
            <ListDialog
                onCancel={()=>setCreating(false)}
                onSave={createList}
                onSaved={()=>{
                    setCreating(false)
                    reload()
                }}
            />
           )}
        </div>
    )
}