import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getGame } from "../api/gamesApi";
import type { Game } from "../types/Game";
import { GameDetails } from "../components/GameDetails";
import { DeleteGameDialog } from "../components/DeleteGameDialog";

export function GameDetailsPage(){
    const { gameId } = useParams()
    const [game, setGame]=useState<Game|null>()
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
    const [editing, setEditing] = useState(false)
    const [reload, setReload]=useState(0)
    const[confirmDelete, setConfirmDelete]= useState(false)
    const navigate = useNavigate()
    useEffect(()=>{
        let active = true
        async function load(){
            try{
                if(!gameId) return
                const result = await getGame({gameId})
                if(active){
                    setGame(result)
                }
            }catch(cause){
                 if(active){
                    const message = cause instanceof Error ? cause.message : "Falha na consulta"
                    setError(message)
                }
            }finally{
                if(active) setLoading(false)
            }
        }
        void load()
        return ()=>{
            active = false
        }
    },[gameId,reload])
    function reloadDetails(){
        setError("")
        setLoading(true)
        setReload(value=>value+1)
    }

    if(loading) return <p role="status">Carregando jogo...</p>
    if(error) {
        return (
            <div className="space-y-2">
                <p role="alert">{error}</p>
                <button 
                type="button"
                className="rounded bg-slate-800 px-3 py-2"
                onClick={reloadDetails}
                >Tentar novamente</button>
            </div>
        )
    } 
    if(!game)  return <p role="status">Jogo não encontrado</p>
    return(
        <div className="flex flex-col justify-center w-full flex-1 grow">
            <header className="flex flex-wrap justify-between mb-3">
            <Link to="/" className="text-sm text-slate-300 hover:text-yellow-400 flex items-center gap-2">
                <ArrowLeft className="text-slate-300 hover:text-yellow-400" size={16}/>
                Voltar
            </Link>
            <button
              className="mt-3 rounded-lg border border-red-800 px-3 py-2 font-semibold text-red-300"
              type="button"
              onClick={()=>setConfirmDelete(true)}  
            >Excluir do diário</button>
            </header>
            <GameDetails game={game} onEditing={setEditing} isEdting={editing} reload={reloadDetails}/>
            {confirmDelete &&(
                <DeleteGameDialog
                    gameId={game.id}
                    name={game.name}
                    onClose={()=>setConfirmDelete(false)}
                    onDelete={()=> navigate("/",{replace:true})}
                />
            )}
        </div>
    )

}