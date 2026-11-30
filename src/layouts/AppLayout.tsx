import { NavLink, Outlet } from "react-router-dom";


export function AppLayout(){
    return(
        <div className="w-full min-h-screen bg-[#050914] text-slate-100 md:grid-cols-[14rem_minmax(0,1fr)] flex">
            <aside className="border-b border-slate-800 bg-slate-900 p-4 md:border-b-0 md:border-r">
                <p className="mb-6 text-lg font-bold">MyGamesDiary</p>
                <nav className="min-w-60">
                    <NavLink to="/" end 
                    className="block rounded-lg bg-yellow-400 px-3 py-2 font-semibold text-slate-950 mb-2"
                    >Bilioteca</NavLink>
                    <NavLink to="/lists"
                    className="block rounded-lg bg-yellow-400 px-3 py-2 font-semibold text-slate-950"
                    >Minhas Listas</NavLink>
                </nav>
            </aside>
            <main className="min-w-0 flex flex-col flex-1 p-4 sm:p-8"><Outlet/></main>
        </div>
    )
}