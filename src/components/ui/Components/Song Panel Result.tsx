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
      className=" pb-4 border-gray-200 flex flex-row"
      style={{
        borderBottom: `1px solid #e5e7eb`,
      }}
    >
      {/* <h3>{trackId}</h3> */}
      <div
        id="top-wrapper"
        className="group flex flex-row w-full gap-1 items-center"
      >
        <div id="top-text-wrapper" className="flex flex-col gap-1 w-full">
          <h3 className="font-semibold text-sm text-left text-ellipsis whitespace-nowrap line-clamp-1 overflow-hidden">
            {title}
          </h3>
          <p className="text-xs text-gray-500 pb-1 text-left text-ellipsis whitespace-nowrap line-clamp-1 overflow-hidden">
            {artist}
          </p>
          <Badge variant="secondary">{bpm} BPM</Badge>
          {/* {isSongInTheSet && (
        <Badge variant="destructive">Already in this set</Badge>
      )} */}
        </div>
        <Button
          className="group opacity-0 group-hover:opacity-100"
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
