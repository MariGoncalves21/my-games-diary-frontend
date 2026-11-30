import type { Game, GameListItemResponse } from "../types/Game";

export function toGame(dto:GameListItemResponse):Game{
    return {
        ...dto,
        genre:dto.genre?.trim() || "Gênero não informado",
        rating:dto.rating ?? 0,
        notes: dto.notes ?? "",
        imageUrl:dto.imageUrl?.trim() ?? ""
    }
} 