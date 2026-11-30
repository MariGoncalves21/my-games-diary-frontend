import { useEffect, useState } from "react";
import { getListGames, getLists, type GameList } from "../api/listApi";
import type { Game } from "../types/Game";
type ListCardData = {list :GameList, games:Game[]}
export function useListsData(){
    const [lists, setLists] = useState<ListCardData[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError]= useState("")
    const [attempt, setAttempt]= useState(0)

    useEffect(()=>{
        let active = true

        async function load(){
            try{
                const lists = await getLists()
                const cards = await Promise.all(lists.map( async list =>({
                    list,
                    games: await getListGames(list.id)
                })))
                if(active) setLists(cards)
            }catch(error){
                if(active) setError(`Falha ao carregar ${error}`)
        }   finally{
            if(active) setLoading(false)
        }
        }
        void load()
        return ()=>{active:false}
    },[attempt])
    function reload(){
        setError("")
        setLoading(true)
        setAttempt(value =>value+1)
    }
    return {lists,loading,error,reload}
}