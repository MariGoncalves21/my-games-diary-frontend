import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useRef } from "react"
import { GameStatus, type Game, type UpdateGameInput } from "../types/Game"
import { schema, type GameForm } from "./AddGameDialog"
import { useForm } from "react-hook-form"
import { updateGame } from "../api/gamesApi"
type EditGameDialogProps={
    onClose: ()=>void
    onSave: ()=>void
    game: Game
}
const statusOptions =[
    {value:"wishlist", label: "Quero Jogar"},
    {value:"playing", label: "Jogando"},
    {value:"completed", label: "Concluido"}
]
type EditGameForm = GameForm &{
    favorite?:boolean
}
export function EditGameDialog({onClose, onSave,game}:EditGameDialogProps){
     const dialogRef = useRef<HTMLDialogElement>(null)
        useEffect(()=>{
            const dialog = dialogRef.current
            dialog?.showModal()
            return ()=> {dialog?.close()}
        })
        const {register,handleSubmit,watch,setError, 
        formState:{errors,isSubmitting:saving}} = useForm<EditGameForm>({
           defaultValues:{
                name:game.name,
                platform: game.platform,
                genre: game.genre ?? "",
                status: game.status,
                progress: String(game.progress),
                rating: game.rating ?? 1,
                imageUrl: game.imageUrl ?? "",
                notes: game.notes ?? "",
                favorite:game.favorite 
            }
        })
        async function submit(fields:EditGameForm){
            const progress = fields.status === GameStatus.Wishlist ? 0 :
            fields.status === GameStatus.Completed ? 100: fields.progress 

            const input:UpdateGameInput ={
                name: fields.name.trim(),
                platform: fields.platform.trim(),
                genre: fields.genre.trim(),
                status: fields.status,
                progress:Number(progress),
                rating: Number(fields.rating),
                notes: fields.notes.trim(),
                favorite:fields.favorite ?? false,
                urlImage: fields.imageUrl
            }

            try{
                await updateGame(game.id,input)
                onSave()
            }catch (error){
                const message = `Falha ao salvar ${error}`
                setError("root",{message})            
            }
        }
        const progress = watch("progress")
        const field = "mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2";
    return(
         <dialog
      ref={dialogRef}
      aria-labelledby="add-game-title"
      className="m-auto max-h-[90dvh] w-[min(94vw,34rem)] rounded-xl border border-slate-800 bg-slate-900 p-5 text-slate-100 backdrop:bg-slate-950/80"
      onCancel={event => {
        event.preventDefault();
        if (!saving) onClose();
      }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 id="add-game-title" className="text-xl font-bold">Adicionar jogo</h2>
        <button type="button" aria-label="Fechar" disabled={saving} onClick={onClose}>✕</button>
      </div>
      <form className="space-y-4" noValidate onSubmit={handleSubmit(submit)}>
        <fieldset disabled={saving} className="space-y-4">
          <label className="block text-sm">
            Nome do jogo
            <input {...register("name")} placeholder="Ex.: Hollow Knight" className={field} />
            <p className="text-red-300">{errors.name?.message}</p>
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              Plataforma
              <select {...register("platform")} className={field}>
                <option value="">Selecione</option>
                {["PC", "Nintendo Switch", "PlayStation 5", "Xbox Series"].map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <p className="text-red-300">{errors.platform?.message}</p>
            </label>
            <label className="text-sm">
              Gênero (opcional)
              <input {...register("genre")} className={field} placeholder="Ex.: Aventura" />
            </label>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm">Status</legend>
            <div className="grid grid-cols-3 gap-2">
              {statusOptions.map(option => (
                <label key={option.value} className="cursor-pointer rounded-lg border border-slate-700 p-2 text-sm has-checked:border-yellow-400 has-checked:text-yellow-300">
                  <input type="radio" className="mr-1" {...register("status")} value={option.value} />
                  {option.label}
                </label>
              ))}
            </div>
            <p className="text-red-300">{errors.status?.message}</p>
          </fieldset>

          <label className="block text-sm">
            Progresso · {progress}%
            <input type="range" min="0" max="100" {...register("progress")} className="mt-2 block w-full accent-yellow-400" />
            <p className="text-red-300">{errors.progress?.message}</p>
          </label>
          <label className="block text-sm">
            Nota (opcional)
            <select {...register("rating")} className={field}>
              <option value="">Sem nota</option>
              {[1, 2, 3, 4, 5].map(value => <option value={value} key={value}>★ {value}</option>)}
            </select>
            <p className="text-red-300">{errors.rating?.message}</p>
          </label>
          <label className="block text-sm">
            URL da capa (opcional)
            <input type="url" {...register("imageUrl")} placeholder="https://…" className={field} />
            <p className="text-red-300">{errors.imageUrl?.message}</p>
          </label>
           <label className="block text-sm">
            Marcar como favorito
            <input type="checkbox" {...register("favorite")} className={field} />
            <p className="text-red-300">{errors.imageUrl?.message}</p>
          </label>
          <label className="block text-sm">
            Anotações (opcional)
            <textarea {...register("notes")} rows={3} className={field} />
          </label>
        </fieldset>
        {errors.root && <p role="alert" className="text-sm text-red-300">{errors.root.message}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" disabled={saving} onClick={onClose} className="rounded-lg border border-slate-700 px-3 py-2">Cancelar</button>
          <button type="submit" disabled={saving} className="rounded-lg bg-yellow-400 px-3 py-2 font-semibold text-slate-950 disabled:opacity-60">
            {saving ? "Salvando…" : "Adicionar ao diário"}
          </button>
        </div>
      </form>
    </dialog>
    )
}