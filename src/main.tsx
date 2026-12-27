import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { useState } from "react";
import "./index.css";
import App from "./App.tsx";
import { SongsPage } from "./components/ui/Components/Songs Page.tsx";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { BrowserRouter, Routes, Route } from "react-router";
import { Navbar } from "./components/ui/Components/Navbar.tsx";
import { NewSongDialog } from "./components/ui/Components/NewSong.tsx";
import { HomePage } from "./components/ui/Components/Home.tsx";
import { SelectedSet } from "./components/ui/Components/Selected Set.tsx";

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string);

// function Root() {
//   const [isNewSongDialogOpen, setIsNewSongDialogOpen] = useState(false);

//    return (
//     <>
//       <Navbar onNewSongClick={() => setIsNewSongDialogOpen(true)} />

//       <NewSongDialog
//         isDialogOpen={isNewSongDialogOpen}
//         setIsDialogOpen={setIsNewSongDialogOpen}
//       />

//       <Routes>
//         <Route path="/" element={<App />} />
//         <Route path="/songs" element={<SongsPage />} />
//       </Routes>
//     </>
//   );
// }

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConvexProvider client={convex}>
      <BrowserRouter>
        {/* <Routes>
          <Route path="/" element={<App />} />
          <Route path="/songs" element={<SongsPage />} />
        </Routes> */}
        <Routes>
          <Route element={<App />}>
            <Route index element={<HomePage />} />
            <Route path="songs" element={<SongsPage />} />
            <Route path="sets/:selectedSetId" element={<SelectedSet />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConvexProvider>
  </StrictMode>,
);
