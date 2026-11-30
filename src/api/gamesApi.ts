
import type { Game, GameCreateInput, GameDetailParams, GameDetailResponse, UpdateGameInput } from "../types/Game"

const API_URL = import.meta.env.VITE_API_URL
export async function listGames():Promise<Game[]>{
    const response = await fetch("/api/games")
    if(!response.ok){
        throw new Error("Erro na api"+ response.status)
    }
    const games:Game[] = await response.json()
    return games
}

export async function getGame({gameId}:GameDetailParams):Promise<GameDetailResponse | null>{
    const response = await fetch("/api/games/"+encodeURIComponent(gameId))
    if(response.status === 400) return null
    if(!response.ok){
        throw new Error("A Api retornou "+ response.status)
    }
    return response.json()
}
export async function createGame(game:GameCreateInput):Promise<void>{
    const response = await fetch(`${API_URL}/api/games`,{
        method:'POST',
        headers:{ "Content-Type": "application/json" },
        body:JSON.stringify(game)
    })
    if(!response.ok) throw new Error("Erro no cadastro" + response.status)
}
export async function updateGame(id:string, input:UpdateGameInput):Promise<void>{
    const response = await fetch(`${API_URL}/api/games/${id}`,{
        method:"PATCH",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify(input)        
    })
    if(!response.ok){
        throw new Error("Não foi possivel atualizar "+ response.status)
}
}
export async function deleteGame(gameId:string):Promise<void> {
    const response = await fetch(`${API_URL}/api/games/${gameId}`,{
        method:"DELETE"
    })
      if(!response.ok){
        throw new Error("Não foi possivel atualizar "+ response.status)
}
}