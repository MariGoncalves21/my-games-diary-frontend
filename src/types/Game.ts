import z from "zod"

export enum GameStatus {
    Wishlist= "wishlist",
    Playing = "playing",
    Played = "played",
    Completed = "completed"
}
export type Game = z.infer<typeof gameResponseSchema>

export const gameResponseSchema = z.object({
    id: z.string(),
    name:z.string().min(1),
    status:z.enum(GameStatus),
    progress:z.number().min(0).max(100),
    genre:z.string().nullish(),
    rating:z.number().min(1).max(5).nullish(),
    notes:z.string().nullish(),
    imageUrl:z.string().nullish(),
    platform: z.string(),
    favorite: z.boolean().optional()
})


export type GameListItemResponse = z.infer<typeof gameResponseSchema> 
export interface GameDetailResponse extends GameListItemResponse{}
export const gameListSchema =z.array(gameResponseSchema)

export interface GameDetailParams{
    gameId:string
}
export interface GameCreateInput{
    name:string
    status:GameStatus
    progress:number
    platform:string
    genre?:string
    rating?:number
    notes?:string
    imageUrl?:string
}
export interface UpdateGameInput{
  platform: string,
  genre: string,
  rating: number,
  urlImage: string,
  cover?: string,
  notes: string,
  favorite: boolean,
  status: GameStatus,
  progress: number
  name: string
}    
