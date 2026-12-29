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
  SelectLabel,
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
  position?: number;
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
  position,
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
  const getShows = useQuery(api.shows.getShows);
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

  // Create a grouped structure of sets by their corresponding show
  const groupedSetsByShow = getShows
    ?.map((show) => ({
      // Spread in the show object and add the sets property belonging to the show
      ...show,
      sets: getSets?.filter((set) => set.showId === show._id) ?? [],
    }))
    // Filter whereby a show has at least one set
    .filter((show) => show.sets.length > 0);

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

  // const [showAddToSet, setShowAddToSet] = useState(false);

  return (
    <Card className="group mx-auto w-full max-w-[640px] shrink-0 p-5">
      <div className="flex flex-col gap-1">
        {/* {songOptionTypeBadge(songOptionType)} */}
        {/* <pre>Track ID: {songId}</pre>
        {setListTrackId && <pre>Set list track ID: {setListTrackId}</pre>} */}
        <div id="badge wrapper" className="flex flex-row gap-2">
          <Badge>{bpm} BPM</Badge>
          <Badge variant="outline">{musicalKey}</Badge>
          {position && <Badge variant="secondary">{position}</Badge>}
        </div>
        <div
          id="top-wrapper"
          className="flex min-w-0 flex-row items-start justify-between gap-2"
        >
          <div
            id="top-text-wrapper"
            className="flex min-w-0 flex-1 flex-col gap-0"
          >
            <p className="line-clamp-1 truncate text-start text-xl font-medium">
              {title}
            </p>
            <p className="text-md line-clamp-1 truncate text-start text-muted-foreground">
              {artist}
            </p>
          </div>
          <div
            id="button-wrapper"
            className="flex shrink-0 flex-row items-center gap-2"
          >
            {/* {isInSongPanel && (
            <Badge variant="destructive">Song already in the set</Badge>
          )} */}
            {songOptionType === SongOptionTypeEnum.Standalone ? (
              <Button
                variant="destructive"
                className="w-fit opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                // className="w-fit"
                onClick={() => onRemoveSongFromLibrary?.(songId)}
              >
                Delete
              </Button>
            ) : null}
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
                    <SelectValue placeholder="Add to a set" />
                  </SelectTrigger>

                  {/* <SelectContent className="w-[200px]">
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
                  </SelectContent> */}
                  <SelectContent className="w-[240px]">
                    {groupedSetsByShow?.map((show) => (
                      <SelectGroup key={show._id}>
                        <SelectLabel>{show.name}</SelectLabel>

                        {show.sets.map((set) => (
                          <SelectItem
                            key={set._id}
                            value={set._id}
                            disabled={setIdsContainingSong?.includes(set._id)}
                          >
                            {set.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ))}
                  </SelectContent>
                </Select>
              </>
            )}

            {/* {songOptionType === SongOptionTypeEnum.Standalone ? (
              <Button
                // className="w-fit invisible group-hover:visible group-focus-within:visible"
                className="w-fit"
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
            ) : null} */}
          </div>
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
