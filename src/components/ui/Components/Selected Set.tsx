import { useParams } from "react-router";
import { api } from "../../../../convex/_generated/api";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { Song } from "./Song";
// import { useState } from "react";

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

  return (
    <>
      <h3>Selected Set: {selectedSetId ?? "None"}</h3>
      {<p>{selectedSet?.name}</p>}
      {/* <pre>{JSON.stringify(selectedSet, null, 2)}</pre> */}
      {setListTracks &&
        setListTracks.map((track) => (
          //   <p key={track._id}>{track.track.title}</p>
          <Song
            key={track._id}
            songId={track.track._id}
            title={track.track.title}
            artist={track.track.artist}
            bpm={track.track.bpm}
            musicalKey={track.track.musicalKey}
            duration={track.track.durationMs}
          />
        ))}
    </>
  );
};
