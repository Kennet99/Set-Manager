import { api } from "../../../../convex/_generated/api";
import { useQuery } from "convex/react";
import { Show } from "./Shows";
import { Song, SongOptionTypeEnum } from "./Song Card";
import { useState } from "react";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";
import { useNavigate } from "react-router";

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

  const navigate = useNavigate();
  const navigateToSelectedSet = (setId: Id<"setlists">) => {
    navigate(`/sets/${setId}`);
  };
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
            navigateToSelectedSet={navigateToSelectedSet}
          />
        ))}
      {/* <p className="pt-4 text-lg">Selected set: {selectedSet?.name}</p>
      <p>SELECTED SET OBJ:</p>
      <pre>{JSON.stringify(selectedSet, null, 2)}</pre>
      <p className="pt-4 text-lg">Songs for the selected set:</p> */}
      {setListTracks?.map((setListTrack) => (
        <Song
          key={setListTrack._id}
          setListTrackId={setListTrack._id}
          songId={setListTrack.track._id}
          title={setListTrack.track.title}
          artist={setListTrack.track.artist}
          bpm={setListTrack.track.bpm}
          musicalKey={setListTrack.track.musicalKey}
          duration={setListTrack.track.durationMs}
          cueIn={setListTrack.cueIn?.name}
          cueOut={setListTrack.cueOut?.name}
          songOptionType={SongOptionTypeEnum.Track}
          setListId={selectedSet?._id}
        />
      ))}
    </>
  );
};
