import { Card } from "../card";
import { Button } from "../button";
import { Badge } from "../badge";
import type { Id } from "../../../../convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";

// type SongOptionType = "standalone" | "track" | "mini";

export enum SongOptionTypeEnum {
  Standalone = "standalone",
  Track = "track",
  Mini = "mini",
}

type SongProps = {
  songId: string;
  title: string;
  artist: string;
  bpm: number;
  musicalKey: string;
  duration: number;
  cueIn?: string;
  cueOut?: string;
  SongOptionType: SongOptionTypeEnum;
  onRemoveSongFromLibrary?: (id: string) => void;
  onAddSongToSet?: (args: { setListId: string; trackId: string }) => void;
  onRemoveSongFromSet?: (args: { setListId: string; trackId: string }) => void;
  setListId?: string;
  isInSongPanel?: boolean;
};

const songOptionTypeBadge = (SongOptionType: SongOptionTypeEnum) => {
  {
    switch (SongOptionType) {
      case SongOptionTypeEnum.Standalone:
        return <Badge>Standalone</Badge>;
      case SongOptionTypeEnum.Track:
        return <Badge variant="secondary">Track</Badge>;
      case SongOptionTypeEnum.Mini:
        return <Badge variant="outline">Mini</Badge>;
      default:
        return null;
    }
  }
};

export const Song = ({
  songId,
  title,
  artist,
  bpm,
  musicalKey,
  duration,
  cueIn,
  cueOut,
  SongOptionType,
  onRemoveSongFromLibrary,
  onAddSongToSet,
  // onRemoveSongFromSet,
  setListId,
  isInSongPanel,
}: SongProps) => {
  const removeSongFromSet = useMutation(api.setListTracks.removeSongFromSet);
  return (
    <Card className="group p-5">
      <div className="flex flex-col gap-1">
        {songOptionTypeBadge(SongOptionType)}
        {SongOptionType === SongOptionTypeEnum.Track ? (
          <Button
            variant="destructive"
            onClick={() =>
              removeSongFromSet({
                setListId: setListId as Id<"setlists">,
                trackId: songId as Id<"tracks">,
              })
            }
          >
            Remove from this set
          </Button>
        ) : null}

        {/* <pre>ID: {songId}</pre> */}
        {<h3 className="text-2xl text-start">{title}</h3>}
        <p className="text-lg text-muted-foreground text-start pb-2">
          {artist}
        </p>
        <div className="flex flex-row gap-2 align-middle">
          {isInSongPanel && (
            <Badge variant="destructive">Song already in the set</Badge>
          )}
          <Badge>{bpm} BPM</Badge>
          <Badge>{musicalKey}</Badge>
          <Badge>{duration} sec</Badge>
          {cueIn !== undefined && <Badge>Cue In: {cueIn}</Badge>}
          {cueOut !== undefined && <Badge>Cue Out: {cueOut}</Badge>}
          {SongOptionType === SongOptionTypeEnum.Standalone ? (
            <Button
              variant="destructive"
              className="w-fit invisible group-hover:visible group-focus-within:visible"
              onClick={() => onRemoveSongFromLibrary?.(songId)}
            >
              Delete
            </Button>
          ) : null}
          {SongOptionType === SongOptionTypeEnum.Standalone ? (
            <Button
              className="w-fit invisible group-hover:visible group-focus-within:visible"
              onClick={() =>
                onAddSongToSet?.({
                  setListId: setListId as Id<"setlists">,
                  trackId: songId as Id<"tracks">,
                })
              }
            >
              Add to Set
            </Button>
          ) : null}
        </div>
      </div>
    </Card>
  );
};
