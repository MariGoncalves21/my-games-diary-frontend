import z from "zod";
import { gameListSchema, type Game } from "../types/Game";
import { toGame } from "../mappers/gameMapper";


const API_URL = import.meta.env.VITE_API_URL

const listSchema = z.object({
    id:z.string(),
    name:z.string()
})
export type GameList = z.infer<typeof listSchema>

export async function getLists():Promise<GameList[]>{
    const response = await fetch(`${API_URL}/api/lists`)
    if(!response.ok) throw new Error("Erro na listagem "+response.status)
        return z.array(listSchema).parse(await response.json())
}

export async function createList(name:string):Promise<GameList>{
    const response = await fetch(`${API_URL}/api/lists`,{
        method:"POST",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify({name})
    })
    if(!response.ok) throw new Error("Erro na criação "+response.status)
    return listSchema.parse(await response.json)
}

export async function getListGames(id:string):Promise<Game[]>{
    const response = await fetch(`${API_URL}/api/lists/${id}/games`)
    if(!response.ok) throw new Error("Erro ao carregar lista "+response.status)
    return gameListSchema.parse(await response.json()).map(toGame)
}
export async function getList(id:string):Promise<GameList |null>{
    const response = await fetch(`${API_URL}/api/lists/${id}`)
    if(!response.ok){
        throw new Error( `Erro na requisição ${response.status}`)
    }
    return listSchema.parse(await response.json())
    
}
export async function updateList(id: string, name: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/lists/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new Error("Erro HTTP " + response.status + " ao renomear a lista.");
}

export async function deleteList(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/lists/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Erro HTTP " + response.status + " ao excluir a lista.");
}
export async function changeMembership(id:string,gameId:string , method: 'POST' | 'DELETE'):Promise<void>{
    const response =await fetch(`${API_URL}/api/lists/${id}/games/${gameId}`,{method})
    if(!response.ok) throw new Error(`Erro HTTP ${response.status} não foi possivel atualizar lista`)
}