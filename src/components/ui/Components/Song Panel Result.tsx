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
  artist,
}: SongResultSmallProps) => {
  // const removeSongFromSet = useMutation(api.setListTracks.removeSongFromSet);
  const addSongToSet = useMutation(api.setListTracks.addSongToSet);
  return (
    <div
      id={`song-id: ${songId}`}
      className="flex w-full min-w-0 flex-row overflow-hidden border-gray-200 pb-4 shrink-0"
      style={{
        borderBottom: `1px solid #e5e7eb`,
      }}
    >
      {/* <h3>{trackId}</h3> */}
      <div
        id="top-wrapper"
        className="group flex w-full min-w-0 flex-row items-center gap-1"
      >
        <div
          id="top-text-wrapper"
          className="flex min-w-0 flex-1 flex-col gap-1"
        >
          <h3 className="line-clamp-1 truncate text-left text-sm font-semibold">
            {title}
          </h3>
          <p className="line-clamp-1 truncate pb-1 text-left text-xs text-gray-500">
            {artist}
          </p>
          <Badge className="max-w-full truncate" variant="secondary">
            {bpm} BPM
          </Badge>
          {/* {isSongInTheSet && (
        <Badge variant="destructive">Already in this set</Badge>
      )} */}
        </div>
        <Button
          className="group shrink-0 opacity-0 group-hover:opacity-100"
          size="sm"
          disabled={isSongInTheSet}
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
    </div>
  );
};
