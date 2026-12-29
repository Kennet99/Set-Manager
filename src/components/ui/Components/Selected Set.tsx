import { useParams } from "react-router";
import { api } from "../../../../convex/_generated/api";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { Song, SongOptionTypeEnum } from "./Song Card";
import { Button } from "../button";
import { useState } from "react";
import { SongPanel } from "./Song Panel";
import { Search } from "lucide-react";

export const SelectedSet = () => {
  const { selectedSetId } = useParams();
  const selectedSet = useQuery(api.setLists.getSetListById, {
    setListId: selectedSetId as Id<"setlists">,
  });

  const setListTracks = useQuery(
    api.setListTracks.getSetListTracksBySetListId,
    selectedSet
      ? {
          setListId: selectedSetId as Id<"setlists">,
        }
      : "skip",
  );

  const [showAddSongPanel, setShowAddSongPanel] = useState(true);

  return (
    <>
      <div
        id="selected-set-section"
        className="flex h-full min-h-0 min-w-0 flex-row overflow-hidden"
      >
        {showAddSongPanel && (
          <SongPanel
            toggleSidebar={() => setShowAddSongPanel(!showAddSongPanel)}
          />
        )}
        <div
          id="selected-set-details"
          className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden p-8 pb-0"
        >
          <div className="flex min-h-0 flex-1 flex-col gap-4">
            <div
              id="set-heading"
              className="mx-auto flex w-full max-w-[640px] shrink-0 flex-row items-center justify-between"
            >
              {
                <h3 className="line-clamp-1 min-w-0 truncate text-2xl font-semibold">
                  {selectedSet?.name} • {setListTracks?.length ?? 0} tracks
                </h3>
              }
              <Button
                aria-label={
                  showAddSongPanel ? "Hide songs panel" : "Show songs panel"
                }
                variant="secondary"
                className="shrink-0"
                onClick={() => setShowAddSongPanel(!showAddSongPanel)}
              >
                <Search />
              </Button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto pb-8">
              <div className="mx-auto flex w-full max-w-[640px] flex-col gap-4 mt-1">
                {/* <h3>Selected Set: {selectedSetId ?? "None"}</h3> */}
                {/* <pre>{JSON.stringify(selectedSet, null, 2)}</pre> */}
                {setListTracks &&
                  setListTracks.map((track) => (
                    //   <p key={track._id}>{track.track.title}</p>
                    <Song
                      key={track._id}
                      setListTrackId={track._id}
                      songId={track.track._id}
                      title={track.track.title}
                      artist={track.track.artist}
                      bpm={track.track.bpm}
                      musicalKey={track.track.musicalKey}
                      duration={track.track.durationMs}
                      cueIn={track.cueIn?.name}
                      cueOut={track.cueOut?.name}
                      songOptionType={SongOptionTypeEnum.Track}
                      setListId={selectedSetId as Id<"setlists">}
                      note={track.note}
                      position={track.position}
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
