import { Link } from "react-router-dom"
import type { GameList } from "../api/listApi"
import type { Game } from "../types/Game"
import { Cover } from "./Cover"

type Props ={
    list:GameList
    games:Game[]
}
export function ListCard({ games, list }:Props){
    const gameMembers = games
    return(
        <article className=" overflow-hidden rounded-xl bg-slate-900">
            <div className="grid h-24 grid-cols-4 bg-slate-800">
            {gameMembers.map(game=> <Cover key={game.id} url={game.imageUrl as string}/>)}
            </div>
            <div className="space-y-2">
                <h2 className="font-semibold">
                   <Link to={`/lists/${list.id}`}>
                    {list.name}
                   </Link> 
                </h2>
                <p className="text-slate-300 text-sm">{gameMembers.length ? gameMembers.length + "jogos": "Nenhum jogo ainda"}</p>
            </div>
        </article>
    )
}