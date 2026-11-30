import { GameStatus } from "../types/Game"

type BadgeConfig ={
    label:string
    style:string
}
export const gameStatusConfig: Record<GameStatus,BadgeConfig> = {
    [GameStatus.Wishlist]:{
        label:"Quero jogar",
        style:"bg-sky-950 text-sky-300"
    },
    [GameStatus.Playing]:{
        label:"Jogando",
        style:"bg-emerald-950 text-emerald-300"
    },
    [GameStatus.Played]:{
        label:"Jogado",
        style:"bg-amber-950 text-amber-300"
    },
    [GameStatus.Completed]:{
        label:"Concluído",
        style:"bg-violet-950 text-violet-300"
    },
}