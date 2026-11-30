import { GameStatus, type Game } from "../types/Game";
import { Cover } from "./Cover";
import { Progress } from "./Progress";
type GameHighlightsProps ={
    games:Game[]
}
export function GameHighlights({games}:GameHighlightsProps ){
    const playing = games.filter(game=> game.status === GameStatus.Playing)
    const firstPlaying = playing[0]
    return(
        <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
            <section className="relative isolate flex min-h-80 items-end overflow-hidden rounded-xl border border-slate-800 p-5">
                <div className=" absolute inset-0 -z-20">
                    <Cover url={firstPlaying.imageUrl as string}/>

                </div>
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/75 to-black/25 flex items-end">
                    <div className="w-full max-w-md space-y-2 p-3">
                        <p className="text-xs font-semibold uppercase tracking-wide">Continuar jogando</p>
                        <h2 className="text-3xl font-bold">{firstPlaying.name}</h2>
                        <p>{firstPlaying.platform} · {firstPlaying.genre}</p>
                        <Progress game={firstPlaying}/>
                    </div>
                </div>
            </section>
            <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h2 className="text-lg font-bold">Jogando agora · {playing.length}</h2>
                <ul className="mt-4 space-y-3">
                    {playing.map(game=>(
                        <li key={game.id} className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-3">
                            <div className="h-14 overflow-hidden rounded">
                                <Cover url={game.imageUrl as string}/>
                            </div>
                            <div>
                                <p className="font-semibold">{game.name}</p>
                                <p className="text-sm text-slate-400">{game.platform}</p>
                                <Progress game={game}/>
                            </div>
                        </li>
                    ))
                    }
                </ul>
            </section>
        </div>
    )
}