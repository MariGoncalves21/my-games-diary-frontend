import { Star } from "lucide-react";
import { Cover } from "./Cover";
import type { Game } from "../types/Game";
import { gameStatusConfig } from "../utils/badgeConfig";
import { Progress } from "./Progress";
import { Link } from "react-router-dom";
type GameCardProps ={
    game:Game
}
export function GameCard({ game}: GameCardProps){
    const { label, style} = gameStatusConfig[game.status]
    return(
        <div className="min-w-0 flex flex-col gap-1">
            <div className="relative aspect-2/3 overflow-hidden rounded-xl">
                <Cover url={game.imageUrl as string} />
                <span className=" absolute left-2 top-2 rounded bg-slate-950 px-2 py-1 text-sm flex items-center gap-1">
                    <Star color="#fff" fill="#FFCC00"/>
                    {game.rating}
                </span>
            </div>
           <Link to={`/games/`+encodeURIComponent(game.id)} className="mt-3 font-semibold">{game.name}</Link>
           <p className="text-sm text-slate-400">{game.platform} · {game.genre}</p>
           <span className={`rounded px-3 py-1  text-xs font-semibold w-fit ${style}`}>
            {label}
           </span>
           <Progress game={game}/>
        </div>
    )
}