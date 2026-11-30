import { ArrowLeft, Plus } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Progress } from "../components/Progress";
import { useEffect, useState } from "react";
import {
  changeMembership,
  getList,
  getListGames,
  updateList,
  type GameList,
} from "../api/listApi";
import type { Game } from "../types/Game";
import { listGames } from "../api/gamesApi";
import { Cover } from "../components/Cover";
import { gameStatusConfig } from "../utils/badgeConfig";
import { ListDialog } from "../components/ListDialog";
import { AddGameListDialog } from "../components/AddListGameDialog";
import { DeleteListDialog } from "../components/DeleteListDialog";

export function ListDetailsPage() {
  const { listId } = useParams();
  const navigate = useNavigate();
  const [list, setList] = useState<GameList | null>(null);
  const [members, setMembers] = useState<Game[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [removing, setRemoving] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [mode, setMode] = useState<"edit" | "delete" | "add" | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const current = listId ? await getList(listId) : null;
        if (!active) return;
        setList(current);
        if (!current) return;
        const [linked, library] = await Promise.all([
          getListGames(current.id),
          listGames(),
        ]);
        if (active) {
          setMembers(linked);
          setGames(library);
        }
      } catch (error) {
        if (active) setError(`Falha ao carregar, erro HTTP ${error}`);
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [listId, attempt]);

  function reload() {
    setError("");
    setActionError("");
    setLoading(true);
    setAttempt((value) => value + 1);
  }
  async function removeGame(id: string, gameId: string) {
    if (removing) return;
    setRemoving(true);
    setActionError("");
    try {
      await changeMembership(id, gameId, "DELETE");
      reload();
    } catch (error) {
      setActionError(`Falha ao remover, HTTP erro ${error}`);
    } finally {
      setRemoving(false);
    }
  }
  const back = (
    <Link
      to={`/lists/`}
      className="flex items-center gap-2 text-yellow-300 hover:text-yellow-400"
    >
      {" "}
      <ArrowLeft /> Voltar
    </Link>
  );
  if (loading) {
    return (
      <div>
        {back}
        <p role="status"> Carregando lista</p>
      </div>
    );
  }
  if (error) {
    return (
      <div>
        {back}
        <p role="alert">{error}</p>
      </div>
    );
  }
  if (!list) {
    return (
      <div>
        {back}
        <p role="alert">Lista não encontrada</p>
      </div>
    );
  }
  const candidates = games.filter(
    (game) => !members.some((member) => member.id === game.id),
  );
  return (
    <div>
      {back}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p>Lista · {members.length} jogos</p>
          <h1>{list.name}</h1>
        </div>
        <div>
          <button
            disabled={removing}
            onClick={() => setMode("edit")}
            className="rounded bg-slate-800 px-3 py-2"
          >
            Editar Lista
          </button>
          <button
            disabled={removing}
            onClick={() => setMode("delete")}
            className="rounded px-3 py-2 text-red-300"
          >
            Excluir lista
          </button>
          <button
            disabled={removing}
            onClick={() => setMode("add")}
            className="rounded bg-yellow-400 px-3 py-2 font-semibold text-slate-950"
          >
            <Plus />
            Adicionar jogos
          </button>
        </div>
      </header>
      {actionError && <p role="alert">{actionError}</p>}
      <section>
        {members.length === 0 ? (
          <section className="space-y-2 rounded-xl bg-slate-900 p-5">
            <h2 className="font-semibold">Lista vazia</h2>
            <p className="text-slate-400">
              Escolha jogos do seu diário para esta lista.
            </p>
            <button
              type="button"
              disabled={removing}
              onClick={() => setMode("add")}
              className="rounded bg-yellow-400 px-3 py-2 font-semibold text-slate-950"
            >
              Adicionar jogos
            </button>
          </section>
        ) : (
          <ul className="divide-y divide-slate-800 rounded-xl bg-slate-900 px-4">
            {members.map((game) => (
              <li
                key={game.id}
                className="grid items-center gap-3 py-3 sm:grid-cols-[minmax(0,2fr)_1fr_7rem_minmax(7rem,1fr)_auto]"
              >
                <Link
                  to={"/games/" + encodeURIComponent(game.id)}
                  className="flex items-center gap-2 hover:text-yellow-400"
                >
                  <span className="h-12 w-9 shrink-0 overflow-hidden rounded">
                    <Cover url={game.imageUrl} />
                  </span>
                  {game.name}
                </Link>
                <p className="text-sm text-slate-400">
                  {game.platform} · {game.genre}
                </p>
                <p className="text-sm">{gameStatusConfig[game.status].label}</p>
                <Progress game={game} />
                <button
                  type="button"
                  disabled={removing}
                  onClick={() => void removeGame(list.id, game.id)}
                  className="text-sm text-red-300"
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {mode === "edit" && (
        <ListDialog
          initialName={list.name}
          onCancel={() => setMode(null)}
          onSave={(name) => updateList(list.id, name)}
          onSaved={() => {
            setMode(null);
            reload();
          }}
        />
      )}
      {mode === "add" && (
        <AddGameListDialog
          games={candidates}
          onCancel={() => setMode(null)}
          onSave={(gameId) => changeMembership(list.id, gameId, "POST")}
          onSaved={() => {
            setMode(null);
            reload();
          }}
        />
      )}
      {mode === "delete" && (
        <DeleteListDialog
          listId={list.id}
          name={list.name}
          onClose={() => setMode(null)}
          onDelete={() => navigate("/lists", { replace: true })}
        />
      )}
    </div>
  );
}
