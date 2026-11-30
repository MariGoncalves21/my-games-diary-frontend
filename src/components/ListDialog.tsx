import { useEffect, useRef, useState, type FormEvent } from "react"

type Props ={
    initialName?: string
    onCancel:()=>void
    onSave:(name:string)=> Promise<unknown>
    onSaved:() =>void
}
export function ListDialog({onCancel,onSave,onSaved,initialName}:Props){
    const [name, setName]=useState(initialName ?? "")
    const [saving,setSaving]=useState(false)
    const [error,setError]=useState("")
    const dialogRef = useRef<HTMLDialogElement>(null)
    const busy = useRef(false)

    useEffect(()=>{
        const dialog = dialogRef.current
        dialog?.showModal()
        return ()=>{ dialog?.close()}
    },[])
    async function submit(event:FormEvent<HTMLFormElement>){
        event.preventDefault()
        if(busy.current) return
        if(!name.trim()){
            setError("Informe o nomde da lista")
            return
        }
        busy.current = true
        setSaving(true)
        setError("")
        
        try{
            await onSave(name.trim())
        }catch(error){
            setError(`Falha ao salvar ${error}`)
        }finally{
            busy.current = false
            setSaving(false)
        }
        onSaved()
    }
    return(
        <dialog
            ref={dialogRef}
            onCancel={(event)=>{
                event.preventDefault()
                if(!busy.current) onCancel()
            }}
            className="m-auto w-[min(94vw,34rem)] rounded-xl bg-slate-900 p-5 text-slate-100 backdrop:bg-black/80"
        >
            <h2 className="mb-4 text-xl font-bold">{initialName === undefined ? "Nova lista":"Editar lista"}</h2>
            <form
            onSubmit={submit}
            className="space-y-4">
                <label htmlFor="" className="block">
                    Nome da Lista
                    <input 
                    required
                    maxLength={150}
                    disabled={saving}
                    value={name}
                    onChange={event=>setName(event.target.value)}
                    type="text" 
                    className="block w-full rounded border border-slate-700 p-2"/>
                </label>
                {error && <p role="alert" className="text-red-300">{error}</p>}
                <div className="flex justify-end gap-2">
                    <button 
                    type="button"
                    disabled={saving}
                    onClick={onCancel}
                    className="px-3 py-2 border border-slate-800 bg-slate-950 text-white" 
                    >Cancelar
                    </button>
                    <button
                    disabled={saving}
                    type="submit"
                     className="rounded bg-yellow-400 px-3 py-2 font-semibold text-slate-950"
                    >{saving ? "Salvando": initialName===undefined ? "Criar lista":"Salvar lista"}</button>
                </div>
            </form>
        </dialog>
    )
}