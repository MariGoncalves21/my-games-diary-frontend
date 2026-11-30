import { useEffect, useRef, useState, type FormEvent } from "react"
import { deleteList } from "../api/listApi"

type DeleteListDialogProps={
    listId:string
    name:string
    onClose:()=>void
    onDelete:()=>void
}
export function DeleteListDialog({listId,name,onClose,onDelete }:DeleteListDialogProps){
    const dialogRef = useRef<HTMLDialogElement>(null)
    const submitting = useRef(false)
    const[deleting,setDeleting]= useState(false)
    const [error,setError] = useState("")

    useEffect(()=>{
        const dialog = dialogRef.current
        dialog?.showModal()
        return ()=>{ dialog?.close()}
    },[])
    async function confirm(event:FormEvent<HTMLFormElement>){
        event.preventDefault()
        if(submitting.current) return

        submitting.current = true
        setDeleting(true)
        setError("")
        try{
            await deleteList(listId)
        }catch(error){
            setError(`Não foi possivel excluir ${error}`)
            return
        }finally{
            submitting.current = false
            setDeleting(false)
        }
        onDelete()
    }
    return(
        <dialog
            ref={dialogRef}
            onCancel={(event)=>{
                event.preventDefault()
                if(!deleting) onClose()
            }}
             className="m-auto w-[min(92vw,28rem)] rounded-xl border border-slate-800 bg-slate-900 p-5 text-slate-100 backdrop:bg-slate-950/80"
        >
            <h2 className="font-semibold">Excluir {name} do diário? </h2>
            <p
            className="mt-2 text-sm text-slate-300" 
            >
                A lista será removida da sua Biblioteca. Esta ação não pode ser desfeita 
            </p>
            {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}
            <form onSubmit={confirm} className="mt-5 flex justify-end gap-2">
                <button 
                disabled={deleting} 
                type="button"
                onClick={onClose} 
                className="rounded-lg border border-slate-700 px-3 py-2"
                >Cancelar</button>
                <button 
                type="submit"
                disabled={deleting}

                className="rounded-lg bg-red-700 px-3 py-2 font-semibold text-white hover:bg-red-600 disabled:opacity-60"
                >{deleting ? "Excluindo" : "Excluir lista"}</button>
            </form>
        </dialog>
    )
}