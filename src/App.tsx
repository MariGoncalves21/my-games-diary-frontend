
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { LibraryPage } from "./pages/libraryPage";
import { GameDetailsPage } from "./pages/gameDetailsPage";
import { ListsPage } from "./pages/ListsPage";
import { ListDetailsPage } from "./pages/ListDetailsPage";

export default function App(){
  return(
    <BrowserRouter>
        <Routes>
          <Route element={<AppLayout/>}>
            <Route index element={<LibraryPage/>}/>
            <Route path="/games/:gameId" element={<GameDetailsPage/>}/>
            <Route path="/lists" element={<ListsPage/>}/>
            <Route path="/lists/:listId" element={<ListDetailsPage/>}/>
          </Route>
        </Routes>
    </BrowserRouter>
  )
}