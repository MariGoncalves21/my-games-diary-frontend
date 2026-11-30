import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GameStatus, type GameCreateInput } from "../types/Game";
import { createGame } from "../api/gamesApi";

const schema = z.object({
  name: z.string().trim().min(1, "Informe o nome"),
  platform: z.string().min(1, "Selecione a plataforma"),
  status: z.enum(GameStatus),
  progress: z.string().refine(value => value !== "" && Number(value) >= 0 && Number(value) <= 100, "Progresso inválido"),
  genre: z.string().trim(),
  rating: z.enum(["", "1", "2", "3", "4", "5"]),
  imageUrl: z.union([z.url("URL inválida"), z.literal("")]),
  notes: z.string().trim(),
});

type GameForm = z.infer<typeof schema>;

const field = "mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2";
const statusOptions = [
  { value: "wishlist", label: "Quero jogar" },
  { value: "playing", label: "Jogando" },
  { value: "completed", label: "Concluído" },
];

type Props = {
  onClose: () => void;
  onSaved: () => void;
};

export function AddGameDialog({ onClose, onSaved }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { register, handleSubmit, watch, setError,
    formState: { errors, isSubmitting: saving }
  } = useForm<GameForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "", platform: "", status: GameStatus.Wishlist,
      progress: "0", genre: "", rating: "", imageUrl: "", notes: "",
    },
  });

  const progress = watch("progress");

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => { dialog?.close(); };
  }, []);

  async function submit(data: GameForm) {
    const input: GameCreateInput = {
      name: data.name,
      platform: data.platform,
      status: data.status,
      progress: Number(data.progress),
      completed: data.status === "completed",
      favorite: false,
    };

    if (data.genre) input.genre = data.genre;
    if (data.rating) input.rating = Number(data.rating);
    if (data.imageUrl) input.imageUrl = data.imageUrl;
    if (data.notes) input.notes = data.notes;

    try {
      await createGame(input);
      onSaved();
    } catch {
      setError("root", { message: "Não foi possível cadastrar o jogo." });
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="add-game-title"
      className="m-auto max-h-[90dvh] w-[min(94vw,34rem)] rounded-xl border border-slate-800 bg-slate-900 p-5 text-slate-100 backdrop:bg-slate-950/80"
      onCancel={event => {
        event.preventDefault();
        if (!saving) onClose();
      }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 id="add-game-title" className="text-xl font-bold">Adicionar jogo</h2>
        <button type="button" aria-label="Fechar" disabled={saving} onClick={onClose}>✕</button>
      </div>
      <form className="space-y-4" noValidate onSubmit={handleSubmit(submit)}>
        <fieldset disabled={saving} className="space-y-4">
          <label className="block text-sm">
            Nome do jogo
            <input {...register("name")} placeholder="Ex.: Hollow Knight" className={field} />
            <p className="text-red-300">{errors.name?.message}</p>
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              Plataforma
              <select {...register("platform")} className={field}>
                <option value="">Selecione</option>
                {["PC", "Nintendo Switch", "PlayStation 5", "Xbox Series"].map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <p className="text-red-300">{errors.platform?.message}</p>
            </label>
            <label className="text-sm">
              Gênero (opcional)
              <input {...register("genre")} className={field} placeholder="Ex.: Aventura" />
            </label>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm">Status</legend>
            <div className="grid grid-cols-3 gap-2">
              {statusOptions.map(option => (
                <label key={option.value} className="cursor-pointer rounded-lg border border-slate-700 p-2 text-sm has-checked:border-yellow-400 has-checked:text-yellow-300">
                  <input type="radio" className="mr-1" {...register("status")} value={option.value} />
                  {option.label}
                </label>
              ))}
            </div>
            <p className="text-red-300">{errors.status?.message}</p>
          </fieldset>

          <label className="block text-sm">
            Progresso · {progress}%
            <input type="range" min="0" max="100" {...register("progress")} className="mt-2 block w-full accent-yellow-400" />
            <p className="text-red-300">{errors.progress?.message}</p>
          </label>
          <label className="block text-sm">
            Nota (opcional)
            <select {...register("rating")} className={field}>
              <option value="">Sem nota</option>
              {[1, 2, 3, 4, 5].map(value => <option value={value} key={value}>★ {value}</option>)}
            </select>
            <p className="text-red-300">{errors.rating?.message}</p>
          </label>
          <label className="block text-sm">
            URL da capa (opcional)
            <input type="url" {...register("imageUrl")} placeholder="https://…" className={field} />
            <p className="text-red-300">{errors.imageUrl?.message}</p>
          </label>
          <label className="block text-sm">
            Anotações (opcional)
            <textarea {...register("notes")} rows={3} className={field} />
          </label>
        </fieldset>
        {errors.root && <p role="alert" className="text-sm text-red-300">{errors.root.message}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" disabled={saving} onClick={onClose} className="rounded-lg border border-slate-700 px-3 py-2">Cancelar</button>
          <button type="submit" disabled={saving} className="rounded-lg bg-yellow-400 px-3 py-2 font-semibold text-slate-950 disabled:opacity-60">
            {saving ? "Salvando…" : "Adicionar ao diário"}
          </button>
        </div>
      </form>
    </dialog>
  );
}