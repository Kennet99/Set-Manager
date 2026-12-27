import { Badge } from "../badge";
import { Button } from "../button";
import type { Id } from "../../../../convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Plus } from "lucide-react";

type SongResultSmallProps = {
  songId: string;
  title: string;
  artist?: string;
  bpm: number;
  cueIn?: string;
  cueOut?: string;
  onAddSongToSet?: (args: { setListId: string; trackId: string }) => void;
  onRemoveSongFromSet?: (args: { setListId: string; trackId: string }) => void;
  setListId?: string;
  trackId: string;
  isSongInTheSet?: boolean;
};

export const SongResultSmall = ({
  setListId,
  songId,
  title,
  bpm,
  isSongInTheSet,
}: SongResultSmallProps) => {
  // const removeSongFromSet = useMutation(api.setListTracks.removeSongFromSet);
  const addSongToSet = useMutation(api.setListTracks.addSongToSet);
  return (
    <div className="stroke-pink-500 stroke-1 stroke-solid">
      {/* <h3>{trackId}</h3> */}
      <h3>{title}</h3>
      <Badge>{bpm}</Badge>
      {isSongInTheSet && (
        <Badge variant="destructive">Already in this set</Badge>
      )}
      <Button
        size="sm"
        onClick={() =>
          addSongToSet({
            setListId: setListId as Id<"setlists">,
            trackId: songId as Id<"tracks">,
          })
        }
      >
        <Plus />
      </Button>
    </div>
  );
};
