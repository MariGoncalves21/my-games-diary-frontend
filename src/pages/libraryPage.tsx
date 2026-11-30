import { useEffect, useState } from "react";
import { GameHighlights } from "../components/GameHighlights";
import { GameLibrary } from "../components/GameLibrary";
import { GameStatus, type Game } from "../types/Game";
import { listGames } from "../api/gamesApi";
import { AddGameDialog } from "../components/AddGameDialog";
import { Plus } from "lucide-react";

export function LibraryPage(){
    const [games,setGames]=useState<Game[]>([])
    const [loading, setLoading] =useState(false)
    const [error, setError] = useState("")
    const [query, setQuery] = useState("")
    const [showAddGame, setShowAddGame]=useState(false)
    useEffect(()=>{
        let active = true

        async function load(){
            try{
                const result = await listGames()
                if(active) setGames(result)
            }catch(error){
                if(active){
                    const message = error instanceof Error ? error.message : "Falha na consulta"
                    setError(message)
                }
            }finally{
                if(active) setLoading(false)
            }
        }
        void load()
        return ()=>{ active = false}
    },[])

    function retry(){
        setLoading(true)
        setError("")
    }
    const ready = !loading
    const playingCount = games.filter(game=> game.status === GameStatus.Playing)
    return(
        <div className="space-y-8">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold">Biblioteca</h1>
                    {ready && <p>{games.length} jogos · {playingCount.length} jogando agora</p>}
                </div>
                {ready && games.length > 0 &&(
                    <div className="flex items-center gap-2">

                    <input 
                    type="text"
                    placeholder="Buscar por nome ou gênero"
                    aria-label="Buscar por nome ou gênero" 
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 sm:w-64"
                    onChange={(event)=>setQuery(event.target.value)}
                    />
                    <button
                        type="button"
                        onClick={() => setShowAddGame(true)}
                        className=" flex rounded-lg bg-yellow-400 px-3 py-2 font-semibold text-slate-950"
                        >
                        <Plus/> Adicionar jogo
                    </button>
                    </div>
                )}
            </header>
            {loading && <p>Carregando jogos...</p>}
             {error && (
                <div className="space-y-3 rounded-xl border border-red-900 bg-slate-900 p-4">
                    <p role="alert" className="text-red-300">{error}</p>
                    <button 
                    type="button" 
                    onClick={retry} 
                    className="rounded bg-yellow-400 px-3 py-2 font-semibold text-slate-950"
                    >Tente novamente</button>
                </div>
             )
             }
             {ready && games.length === 0 && (
                <p>Nenhum jogo na biblioteca</p>
             )}
             {ready && games.length > 0 &&(
            <>
            <GameHighlights games={games}/>
            <GameLibrary games={games} query={query}/>
            </>
             )}   
            {showAddGame&&(
                <AddGameDialog
                onClose={()=>setShowAddGame(false)}
                onSave={()=>{
                    setShowAddGame(false)
                    setQuery("")
                    retry()
                }}
                />
            )

            }
        </div>
    )
}