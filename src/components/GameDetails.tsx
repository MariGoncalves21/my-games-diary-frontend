import { Star } from "lucide-react";
import type { Game } from "../types/Game";
import { gameStatusConfig } from "../utils/badgeConfig";
import { Cover } from "./Cover";
import { Progress } from "./Progress";
import type { Dispatch, SetStateAction } from "react";
import { EditGameDialog } from "./EditGameDialog";

type GameDetailsProps = {
  game: Game;
  isEdting:boolean
  onEditing:Dispatch<SetStateAction<boolean>>
  reload:()=>void
};
export function GameDetails({ game,isEdting,onEditing, reload }: GameDetailsProps) {
  if(!game) return
  return (
    <section className="flex flex-col w-full h-full">
      <header className="relative isolate flex w-full min-h-64 items-end gap-4 overflow-hidden p-4 rounded-xl bg-slate-900">
        <div className="absolute inset-0 -z-20 opacity-60">
          <Cover url={game.imageUrl as string} />
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950 via-slate-950/70 to-transparent" />
        <div className="h-36 w-24 shrink-0 overflow-hidden rounded-lg">
          <Cover key={game.imageUrl} url={game.imageUrl as string} />
        </div>
        <div>
          <p
            className={`text-sm font-semibold rounded p-1 text-center w-fit ${gameStatusConfig[game.status].style}`}
          >
            {gameStatusConfig[game.status].label}
          </p>
          <h1 className="text-3xl font-bold">{game.name}</h1>
          <p className="text-slate-300">
            {game.platform} · {game.genre}
          </p>
        </div>
        <button
        type="button"
          className="mt-3 rounded-lg bg-yellow-400 px-3 py-2 font-semibold text-slate-950"
          onClick={()=>onEditing(true)}
        >Editar jogo</button>
      </header>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr] w-full">
        <div className="space-y-4">
          <section className="space-y-3 rounded-xl bg-slate-900 p-5">
            <h2 className="font-semibold">Progresso</h2>
            <div className="flex gap-2">
            <Progress game={game} />
            <p>{game.progress}%</p>
            </div>
          </section>
          <section className="space-y-2 rounded-xl bg-slate-900 p-5">
            <h2 className="font-semibold">Sua Nota</h2>
            <p>
              {game.rating != null && game.rating > 0 ? (
                <div className="flex gap-2 items-center text-lg">
                  <Star size={18}/>
                  {game.rating}
                </div>
              ) : (
                "Sem nota"
              )}
            </p>
          </section>
          <section className="space-y-2 rounded-xl bg-slate-900 p-5">
            <h2 className="font-semibold">Anotaçoões</h2>
            <p>{game.notes || "Sem Anotações"}</p>
          </section>
        </div>
        <aside className="self-start rounded-xl bg-slate-900 p-5 w-full">
          <h2 className="mb-3 font-semibold">Detalhes</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <dt>Plataforma</dt>
              <dd>{game.platform}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>Gênero</dt>
              <dd>{game.genre}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>Status</dt>
              <dd>{gameStatusConfig[game.status].label}</dd>
            </div>
          </dl>
        </aside>
      </section>
      {isEdting &&(
        <EditGameDialog
        game={game}
        onClose={()=>onEditing(false)}
        onSave={()=>{
          onEditing(false)
          reload()
        }} />
      )
      }
    </section>
  );
}
