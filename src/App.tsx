import { useState } from "react";
import "./App.css";

// import { useMutation, useQuery } from "convex/react";
// import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";

import { Navbar } from "./components/ui/Components/Navbar";
// import { Song } from "./components/ui/Components/Song";
// import { Show } from "./components/ui/Components/Show";
import { NewSongDialog } from "./components/ui/Components/NewSong";
import { Outlet } from "react-router/internal/react-server-client";

type NewSong = {
  userId: Id<"users">;
  title: string;
  artist: string;
  bpm: number | "";
  musicalKey: string;
  durationMs: number | "";
};

// const MY_USER_ID = "jn72w3hcwmnh3npgdwde8yd24n8mtqcq" as Id<"users">;

export default function App() {
  // const setLists = useQuery(api.setLists.getSetLists);

  const [isNewSongDialogOpen, setIsNewSongDialogOpen] = useState(false);

  return (
    <>
      <Navbar onNewSongClick={() => setIsNewSongDialogOpen(true)} />
      <NewSongDialog
        isDialogOpen={isNewSongDialogOpen}
        setIsDialogOpen={setIsNewSongDialogOpen}
      />
      <Outlet />
    </>
  );
}
