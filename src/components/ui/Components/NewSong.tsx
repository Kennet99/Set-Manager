import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { MY_USER_ID } from "../../../App";
import { Button } from "../button";
import { Input } from "../input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import type { Id } from "../../../../convex/_generated/dataModel";

type NewSongDialogProps = {
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
};

type NewSong = {
  userId: Id<"users">;
  title: string;
  artist: string;
  bpm: number | "";
  musicalKey: string;
  durationMs: number | "";
};

export const NewSongDialog = ({
  isDialogOpen,
  setIsDialogOpen,
}: NewSongDialogProps) => {
  const [newSong, setNewSong] = useState<NewSong>({
    userId: MY_USER_ID,
    title: "",
    artist: "",
    bpm: "",
    musicalKey: "",
    durationMs: "",
  });

  const addTrack = useMutation(api.tracks.addTrack);

  const { userId, title, artist, bpm, musicalKey, durationMs } = newSong;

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
    setIsDialogOpen(false);
    setNewSong({
      userId: MY_USER_ID,
      title: "",
      artist: "",
      bpm: "",
      musicalKey: "",
      durationMs: "",
    });
  };
  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Song</DialogTitle>
          {/* <DialogDescription>
          </DialogDescription> */}
        </DialogHeader>
        <form className="grid w-full grid-cols-2 gap-4" onSubmit={addSong}>
          <Input
            placeholder="Song title"
            value={title}
            onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}
          />
          <Input
            placeholder="Artist"
            value={artist}
            onChange={(e) => setNewSong({ ...newSong, artist: e.target.value })}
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
                durationMs: e.target.value === "" ? "" : Number(e.target.value),
              })
            }
          />
          <div className="col-span-2 flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Add</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
