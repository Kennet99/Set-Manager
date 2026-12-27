import { api } from "../../../../convex/_generated/api";
import { useQuery } from "convex/react";
import { Show } from "./Show";
import { Song } from "./Song";
import { useEffect, useState } from "react";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";

export const HomePage = () => {
  const shows = useQuery(api.shows.getShows);

  const [selectedSet, setSelectedSet] = useState<Doc<"setlists"> | null>(null);
  const setListTracks = useQuery(
    api.setListTracks.getSetListTracksBySetListId,
    selectedSet
      ? {
          setListId: selectedSet?._id as Id<"setlists">,
        }
      : "skip",
  );

  //   useEffect(() => {
  //     console.log("Selected set changed:", selectedSet?._id);
  //   }, [selectedSet]);
  return (
    <>
      <h3>My shows</h3>
      {shows &&
        shows.map((show) => (
          <Show
            key={show._id}
            showId={show._id}
            title={show.name}
            date={show.showDate}
            venue={show.venue}
            selectedSet={selectedSet}
            setSelectedSet={setSelectedSet}
          />
        ))}
      <p className="pt-4 text-lg">Selected set: {selectedSet?.name}</p>
      <p>
        SELECTED SET OBJ: <pre>{JSON.stringify(selectedSet, null, 2)}</pre>
      </p>
      <p className="pt-4 text-lg">
        Songs for the selected show:{" "}
        {setListTracks?.map((setListTrack) => (
          <Song
            key={setListTrack._id}
            songId={setListTrack.track._id}
            title={setListTrack.track.title}
            artist={setListTrack.track.artist}
            bpm={setListTrack.track.bpm}
            musicalKey={setListTrack.track.musicalKey}
            duration={setListTrack.track.durationMs}
          />
        ))}
      </p>
    </>
  );
};
