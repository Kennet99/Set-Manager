import { useEffect, useState } from "react";
import "./App.css";

import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";

import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./components/ui/dialog";

import { Navbar } from "./components/ui/Components/Navbar";
import { Song } from "./components/ui/Components/Song";
import { Show } from "./components/ui/Components/Show";

type NewSong = {
  userId: Id<"users">;
  title: string;
  artist: string;
  bpm: number | "";
  musicalKey: string;
  durationMs: number | "";
};

const MY_USER_ID = "jn72w3hcwmnh3npgdwde8yd24n8mtqcq" as Id<"users">;

export default function App() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const shows = useQuery(api.shows.getShows);

  const setLists = useQuery(api.setLists.getSetLists);

  const tracks = useQuery(api.tracks.getTracks);
  const addTrack = useMutation(api.tracks.addTrack);
  const deleteTrack = useMutation(api.tracks.deleteTrack);

  const [newSong, setNewSong] = useState<NewSong>({
    userId: MY_USER_ID,
    title: "",
    artist: "",
    bpm: "",
    musicalKey: "",
    durationMs: "",
  });

  const { userId, title, artist, bpm, musicalKey, durationMs } = newSong;

  // const handleAddSong = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   addTrack({
  //     userId: MY_USER_ID,
  //     title: title,
  //     artist,
  //     bpm: bpm,
  //     musicalKey: musicalKey,
  //     durationMs: durationMs,
  //     // ...(newSong as NewSong),
  //   });
  // };

  const addSong = async (e: React.FormEvent) => {
    e.preventDefault();

    if (bpm === "" || durationMs === "") {
      return;
    }

    await addTrack({
      userId,
      title,
      artist,
      bpm,
      musicalKey,
      durationMs,
    });

    setNewSong({
      userId: MY_USER_ID,
      title: "",
      artist: "",
      bpm: "",
      musicalKey: "",
      durationMs: "",
    });
  };

  useEffect(() => {
    console.log("Shows:", shows);
    console.log("Set Lists:", setLists);
    console.log("Tracks:", tracks);
  }, [tracks, shows, setLists]);
  return (
    <>
      <Navbar />
      <Dialog open={isDialogOpen}>
        <DialogTrigger>
          <Button className="w-fit" onClick={() => setIsDialogOpen(true)}>
            New song
          </Button>
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Song</DialogTitle>
            <DialogDescription>
              Fill out the form below to add a new song.
            </DialogDescription>
          </DialogHeader>
          <form className="max-w-40 w-full space-y-2 mb-8" onSubmit={addSong}>
            <h3>Add a new song</h3>
            <Input
              placeholder="Song title"
              value={title}
              onChange={(e) =>
                setNewSong({ ...newSong, title: e.target.value })
              }
            />
            <Input
              placeholder="Artist"
              value={artist}
              onChange={(e) =>
                setNewSong({ ...newSong, artist: e.target.value })
              }
            />
            <Input
              type="number"
              placeholder="BPM"
              value={bpm}
              onChange={(e) =>
                setNewSong({
                  ...newSong,
                  bpm: e.target.value === "" ? "" : Number(e.target.value),
                })
              }
            />
            <Input
              placeholder="Musical Key"
              value={musicalKey}
              onChange={(e) =>
                setNewSong({ ...newSong, musicalKey: e.target.value })
              }
            />
            <Input
              type="number"
              placeholder="Duration (ms)"
              value={durationMs}
              onChange={(e) =>
                setNewSong({
                  ...newSong,
                  durationMs:
                    e.target.value === "" ? "" : Number(e.target.value),
                })
              }
            />
            <Button type="submit">Add</Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
            >
              Cancel
            </Button>
          </form>
        </DialogContent>
      </Dialog>
      {isDialogOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsDialogOpen(false)}
        ></div>
      )}

      {shows &&
        shows.map((show) => (
          <Show
            key={show._id}
            id={show._id}
            title={show.name}
            date={show.showDate}
            venue={show.venue}
          />
        ))}

      {tracks &&
        tracks.map((track) => {
          const {
            _id: trackId,
            title,
            artist,
            bpm,
            musicalKey,
            durationMs,
          } = track;
          return (
            <Song
              key={trackId}
              id={trackId}
              title={title}
              artist={artist}
              bpm={bpm}
              musicalKey={musicalKey}
              duration={durationMs}
              deleteSong={() => deleteTrack({ trackId })}
            />
          );
        })}
    </>
  );
}
