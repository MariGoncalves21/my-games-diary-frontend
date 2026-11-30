import type { Game } from "../types/Game"

type ProgressProps ={
    game: Game
}
export function Progress({ game }:ProgressProps ){
    const percent = Math.min(100,Math.max(0,game.progress ?? 0))
    return(
        <div className="flex w-full items-center gap-3">
            <div 
                role="progressbar"
                aria-label="Progresso de Hades"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                className="h-2 w-full overflow-hidden rounded-full bg-slate-700"
            >
                <div className="h-full rounded-full bg-yellow-400 transition-all duration-300"
                style={{width:`${percent}%`}}
                >
                </div>
            </div>
        </div>
    )
}