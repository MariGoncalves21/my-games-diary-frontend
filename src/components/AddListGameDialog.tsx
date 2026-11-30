import { useEffect, useRef, useState, type FormEvent } from "react"
import type { Game } from "../types/Game"

type Props = {
    games: Game[]
    onCancel: ()=>void
    onSave:(gameId:string)=>Promise<void>
    onSaved: ()=>void
}

export function AddGameListDialog({games,onCancel,onSave,onSaved}:Props){
    const [query,setQuery] = useState("")
    const [selected, setSelected ] = useState("")
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")
    const  dialogRef = useRef<HTMLDialogElement>(null)
    const busy = useRef(false)
    const term = query.trim().toLowerCase()
    const visible = games.filter(game=> game.name.toLowerCase().includes(term)||game.genre?.toLowerCase().includes(term))

    useEffect(()=>{
        const dialog = dialogRef.current
        dialog?.showModal()
        return ()=>{dialog?.close()}
    },[])
    async function submit(event:FormEvent<HTMLFormElement>){
        event.preventDefault()
        if(!selected || busy.current) return
        busy.current = true
        setSaving(true)
        setError("")
       try{
            await onSave(selected)
       }catch(error){
            setError(`Erro ao incluir joggo ${error}`)
            return
       }finally{
        busy.current = false
        setSaving(false)
       }
       onSaved()
    }
    return(
        <dialog
            ref={dialogRef}
            onCancel={event => {
                event.preventDefault()
                if(!busy.current) onCancel()
            }}
            className="m-auto w-[min(92vw,30rem)] rounded-xl bg-slate-900 p-5 text-slate-100 backdrop:bg-black/80"
        >
            <h2 className="mb-4 font-semibold">Adicionar jogo a lista</h2>
            <form onSubmit={submit}>
                <fieldset disabled={saving} className="space-y-3">
                    <label htmlFor="" className="block">
                        Buscar no diário
                        <input
                        value={query}
                        onChange={(event)=>setQuery(event.target.value)}
                        className="block w-full rounded border border-slate-700 p-2" 
                        type="search" />
                    </label>
                    <div className="max-h-52 space-y-2 overflow-auto">
                    {visible.length === 0 && <p>Nenhum jogo disponivel para esta busca</p>}
                    {visible.map(game=>(
                        <label className="flex gap-2">
                            <input
                            value={game.id}
                            checked={selected===game.id}
                            onChange={()=>setSelected(game.id)}
                            className="accent-yellow-400" 
                            type="radio" />
                             {game.name} · {game.platform}
 
                        </label>
                    ))}
                    </div>
                </fieldset>
                {error && <p role="alert" className="text-red-300">{error}</p>}
                <div className="flex justify-end gap-2">
                    <button onClick={onCancel} disabled={saving} type="button">Cancelar</button>
                    <button disabled={saving} type="submit" 
                    className="rounded bg-yellow-400 px-3 py-2 text-slate-950 disabled:opacity-50"
                    >{saving ? "Adicionando... ": "Adicionar jogo"}</button>
                </div>
            </form>
        </dialog>
    )
}