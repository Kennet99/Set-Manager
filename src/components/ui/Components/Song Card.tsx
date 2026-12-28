import { Card } from "../card";
import { Button } from "../button";
import { Badge } from "../badge";
import type { Id } from "../../../../convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { cueOptions } from "../../../cue options";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";
import { TrashIcon } from "lucide-react";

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
  duration?: number;
  cueIn?: string;
  cueOut?: string;
  SongOptionType: SongOptionTypeEnum;
  onRemoveSongFromLibrary?: (id: string) => void;
  onAddSongToSet?: (args: { setListId: string; trackId: string }) => void;
  onRemoveSongFromSet?: (args: { setListId: string; trackId: string }) => void;
  setListId?: string;
  isInSongPanel?: boolean;
  setListTrackId?: string;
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
  setListTrackId,
}: SongProps) => {
  const removeSongFromSet = useMutation(api.setListTracks.removeSongFromSet);
  const updateCuePoint = useMutation(api.setListTracks.updateCuePoint);

  const setCuePoint = async (
    cuePoint: "cueIn" | "cueOut",
    selectedName: string | null,
  ) => {
    if (!setListTrackId || !selectedName) return;

    const value = cueOptions.find((option) => option.name === selectedName);

    if (!value) return;

    await updateCuePoint({
      setListTrackId: setListTrackId as Id<"setlistTracks">,
      cuePoint,
      value,
    });
  };

  const cueInOption = cueOptions.find((option) => option.name === cueIn);
  const cueOutOption = cueOptions.find((option) => option.name === cueOut);

  return (
    <Card className="group p-5 shrink-0">
      <div className="flex flex-col gap-1">
        {/* {songOptionTypeBadge(SongOptionType)} */}
        {/* <pre>Track ID: {songId}</pre>
        {setListTrackId && <pre>Set list track ID: {setListTrackId}</pre>} */}
        <div id="badge wrapper" className="flex flex-row gap-2">
          <Badge>{bpm} BPM</Badge>
          <Badge variant="outline">{musicalKey}</Badge>
        </div>
        <div id="top-wrapper" className="flex flex-row justify-between">
          <div id="top-text-wrapper" className="flex flex-col gap-0">
            <p className="text-xl text-start">{title}</p>
            <p className="text-md text-muted-foreground text-start">{artist}</p>
          </div>
        </div>
        <div className="flex flex-row gap-2 align-middle">
          {isInSongPanel && (
            <Badge variant="destructive">Song already in the set</Badge>
          )}
          {/* {cueIn !== undefined && <Badge>Cue In: {cueIn}</Badge>}
          {cueOut !== undefined && <Badge>Cue Out: {cueOut}</Badge>} */}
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
        <div
          id="controls wrapper"
          className="flex flex-row gap-2 justify-between"
        >
          <div id="cue-point-wrapper" className="flex gap-2">
            <Select
              items={cueOptions.map((item) => ({
                label: item.name,
                value: item.name,
              }))}
              value={cueIn ?? null}
              onValueChange={(value) => setCuePoint("cueIn", value)}
            >
              <SelectTrigger
                className="w-[100px] border-transparent text-white"
                style={
                  cueInOption
                    ? {
                        backgroundColor: `#${cueInOption.color}`,
                        borderColor: `#${cueInOption.color}`,
                      }
                    : {
                        backgroundColor: undefined,
                        borderColor: `#e5e7eb`,
                      }
                }
              >
                <SelectValue placeholder="Cue in" />
              </SelectTrigger>

              <SelectContent className="w-[100px]">
                <SelectGroup>
                  {cueOptions.map((item) => (
                    <SelectItem key={item.name} value={item.name}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select
              items={cueOptions.map((item) => ({
                label: item.name,
                value: item.name,
              }))}
              value={cueOut ?? null}
              onValueChange={(value) => setCuePoint("cueOut", value)}
            >
              <SelectTrigger
                className="w-[100px] border-transparent text-white"
                style={
                  cueOutOption
                    ? {
                        backgroundColor: `#${cueOutOption.color}`,
                        borderColor: `#${cueOutOption.color}`,
                      }
                    : {
                        backgroundColor: undefined,
                        borderColor: `#e5e7eb`,
                      }
                }
              >
                <SelectValue placeholder="Cue out" />
              </SelectTrigger>

              <SelectContent className="w-[100px]">
                <SelectGroup>
                  {cueOptions.map((item) => (
                    <SelectItem key={item.name} value={item.name}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          {SongOptionType === SongOptionTypeEnum.Track ? (
            <Button
              className="w-fit"
              variant="destructive"
              onClick={() =>
                removeSongFromSet({
                  setListId: setListId as Id<"setlists">,
                  trackId: songId as Id<"tracks">,
                })
              }
            >
              <TrashIcon />
            </Button>
          ) : null}
        </div>
      </div>
    </Card>
  );
};
