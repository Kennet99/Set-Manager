import { Card } from "../card";
import { Button } from "../button";
import { Badge } from "../badge";
import type { Id } from "../../../../convex/_generated/dataModel";
import { useQuery, useMutation } from "convex/react";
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
import { SaveIcon, TrashIcon, EditIcon } from "lucide-react";
import { Textarea } from "../textarea";
import { useEffect, useState } from "react";
import { MY_USER_ID } from "../../../App";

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
  songOptionType: SongOptionTypeEnum;
  onRemoveSongFromLibrary?: (id: string) => void;
  onAddSongToSet?: (args: { setListId: string; trackId: string }) => void;
  onRemoveSongFromSet?: (args: { setListId: string; trackId: string }) => void;
  setListId?: string;
  isInSongPanel?: boolean;
  setListTrackId?: string;
  note?: string;
};

// const songOptionTypeBadge = (SongOptionType: SongOptionTypeEnum) => {
//   {
//     switch (SongOptionType) {
//       case SongOptionTypeEnum.Standalone:
//         return <Badge>Standalone</Badge>;
//       case SongOptionTypeEnum.Track:
//         return <Badge variant="secondary">Track</Badge>;
//       case SongOptionTypeEnum.Mini:
//         return <Badge variant="outline">Mini</Badge>;
//       default:
//         return null;
//     }
//   }
// };

export const Song = ({
  songId,
  title,
  artist,
  bpm,
  musicalKey,
  duration,
  cueIn,
  cueOut,
  songOptionType,
  onRemoveSongFromLibrary,
  onAddSongToSet,
  onRemoveSongFromSet,
  setListId,
  isInSongPanel,
  setListTrackId,
  note,
}: SongProps) => {
  // const tracks = useQuery(api.setListTracks.getSetListTracksBySetListId, {
  //   setListId: setListId as Id<"setlists">,
  // });
  const getSets = useQuery(api.setLists.getSetLists);
  // const getSetListTracks = useQuery(api.setListTracks.getSetListTracks);
  const setIdsContainingSong = useQuery(
    api.setListTracks.getSetIdsContainingTrack,
    { trackId: songId as Id<"tracks"> },
  );
  const removeSongFromSet = useMutation(api.setListTracks.removeSongFromSet);
  const updateCuePoint = useMutation(api.setListTracks.updateCuePoint);
  const editNote = useMutation(api.setListTracks.editNote);
  const addSongToSet = useMutation(api.setListTracks.addSongToSet);

  const [showNoteEditor, setShowNoteEditor] = useState(false);

  const showNoteEditorToggle = () => setShowNoteEditor(!showNoteEditor);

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

  const hasNote = note && note.trim().length > 0;

  const [showAddToSet, setShowAddToSet] = useState(false);

  // const [selectedSet, setSelectedSet] = useState<string | null>(
  //   setListId ?? null,
  // );

  return (
    <Card className="group p-5 shrink-0">
      <div className="flex flex-col gap-1">
        {songOptionType === SongOptionTypeEnum.Standalone && (
          <>
            <Select
              items={getSets?.map((set) => ({
                label: set.name,
                value: set._id,
              }))}
              value={setListId ?? ""}
              onValueChange={(value) =>
                addSongToSet({
                  setListId: value as Id<"setlists">,
                  trackId: songId as Id<"tracks">,
                })
              }
            >
              <SelectTrigger className="w-[200px] border-transparen">
                <SelectValue placeholder="Choose a set" />
              </SelectTrigger>

              <SelectContent className="w-[200px]">
                <SelectGroup>
                  {getSets?.map((set) => (
                    <SelectItem
                      key={set._id}
                      value={set._id}
                      disabled={setIdsContainingSong?.includes(set._id)}
                    >
                      {set.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </>
        )}
        {/* {songOptionTypeBadge(songOptionType)} */}
        {/* <pre>Track ID: {songId}</pre>
        {setListTrackId && <pre>Set list track ID: {setListTrackId}</pre>} */}
        <div id="badge wrapper" className="flex flex-row gap-2">
          <Badge>{bpm} BPM</Badge>
          <Badge variant="outline">{musicalKey}</Badge>
        </div>
        <div id="top-wrapper" className="flex flex-row justify-between">
          <div id="top-text-wrapper" className="flex flex-col gap-0">
            <p className="text-xl text-start font-medium text-ellipsis whitespace-nowrap line-clamp-1 overflow-hidden">
              {title}
            </p>
            <p className="text-md text-muted-foreground text-start text-ellipsis whitespace-nowrap line-clamp-1 overflow-hidden">
              {artist}
            </p>
          </div>
        </div>
        <div id="button-wrapper" className="flex flex-row gap-2 align-middle">
          {/* {isInSongPanel && (
            <Badge variant="destructive">Song already in the set</Badge>
          )} */}
          {songOptionType === SongOptionTypeEnum.Standalone ? (
            <Button
              variant="destructive"
              className="w-fit invisible group-hover:visible group-focus-within:visible"
              onClick={() => onRemoveSongFromLibrary?.(songId)}
            >
              Delete
            </Button>
          ) : null}
          {songOptionType === SongOptionTypeEnum.Standalone ? (
            <Button
              className="w-fit invisible group-hover:visible group-focus-within:visible"
              onClick={() => {
                onAddSongToSet?.({
                  setListId: setListId as Id<"setlists">,
                  trackId: songId as Id<"tracks">,
                });
                setShowAddToSet(true);
              }}
            >
              Add to Set
            </Button>
          ) : null}
        </div>
        {songOptionType === SongOptionTypeEnum.Track ? (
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
                          fontWeight: "bold",
                          backgroundColor: `#${cueInOption.color}`,
                          borderColor: `#${cueInOption.color}`,
                        }
                      : {
                          fontWeight: "bold",
                          backgroundColor: undefined,
                          borderColor: `#e5e7eb`,
                        }
                  }
                >
                  <SelectValue placeholder="IN" />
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
                          fontWeight: "bold",
                          backgroundColor: `#${cueOutOption.color}`,
                          borderColor: `#${cueOutOption.color}`,
                        }
                      : {
                          fontWeight: "bold",
                          backgroundColor: undefined,
                          borderColor: `#e5e7eb`,
                        }
                  }
                >
                  <SelectValue placeholder="OUT" />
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
            <div id="secondary-note-options" className="flex gap-2">
              <Button
                className="w-fit"
                variant="secondary"
                onClick={showNoteEditorToggle}
              >
                {showNoteEditor ? <SaveIcon /> : <EditIcon />}
              </Button>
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
            </div>
          </div>
        ) : null}
        {showNoteEditor ? (
          <Textarea
            className="mt-2 min-h-2"
            value={note ?? "Add a note"}
            onChange={(e) =>
              editNote({
                setListTrackId: setListTrackId as Id<"setlistTracks">,
                note: e.target.value,
              })
            }
          />
        ) : // (
        //   <p className="whitespace-pre-wrap text-sm text-muted-foreground pt-2">
        //     {note ?? ""}
        //   </p>
        // )
        undefined}
        {hasNote && !showNoteEditor && (
          <p className="whitespace-pre-wrap text-sm text-muted-foreground pt-2">
            {note ?? ""}
          </p>
        )}
      </div>
    </Card>
  );
};
