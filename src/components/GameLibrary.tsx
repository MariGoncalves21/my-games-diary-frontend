import { useState } from "react"
import { GameStatus, type Game } from "../types/Game"
import { gameStatusConfig } from "../utils/badgeConfig"
import { GameCard } from "./GameCard"

type GamelibraryProps ={
    games:Game[]
    query:string
}
const tabs = ["Todos",...Object.values(GameStatus)] as const


export function GameLibrary({ games, query }:GamelibraryProps){
    const [plataform,setPlataform] = useState("")
    const [tab, settab]= useState<"Todos"| GameStatus>("Todos")
    const plataforms = [...new Set(games.map(game=>game.platform))].sort()

    const search = query.trim().toLocaleLowerCase('pt-br')

    const visibleGames = games.filter(game=>
    (tab ==="Todos"||game.status===tab) && 
    (!plataform || game.platform===plataform) &&
    [game.name,game.genre].some(value=>
        value?.toLocaleLowerCase('pt-BR').includes(search)
    ) 
    )
    return(
        <section>
            <h2 className="text-2xl font-bold">Todos os Jogos</h2>
            <div className="my-4 flex flex-wrap justify-between gap-3">
                <div 
                role="group" 
                aria-label="Filtrar por status" 
                className="flex flex-wrap gap-2">
                    {tabs.map(item=>(
                        <button
                        key={item}
                        type="button"
                        aria-pressed={tab===item}
                        onClick={()=>settab(item)}
                        className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-50" 
                        >
                            {item === "Todos" ? "Todos": gameStatusConfig[item].label} {" "}
                            {item ==="Todos" ? games.length : games.filter(game=>game.status ===item).length}
                        </button>

                    ))}
                </div>
                <select 
                    aria-label="Filtrar por plataforma"
                    value={plataform}
                    onChange={(event)=>setPlataform(event.target.value)}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2"
                >
                    <option value="">Todas as plataformas</option>
                    {plataforms.map(item=>(
                        <option key={item}  value={item}>{item}</option>
                    ))}
                </select>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grig-cols-3 xl:grid-cols-4 2xl:grid-cols-6">
                {visibleGames.map(game=>(
                    <GameCard key={game.id} game={game}/>
                ))}
            </ul>
        </section>
    )
}