import { api } from "../../../../convex/_generated/api";
import { useQuery, useMutation } from "convex/react";
import { Show } from "./Shows";
import { Song, SongOptionTypeEnum } from "./Song Card";
import { useState } from "react";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";
import { useNavigate } from "react-router";
import { Button } from "../button";

export const HomePage = () => {
  const shows = useQuery(api.shows.getShows);
  const addShow = useMutation(api.shows.addShow);
  const deleteShow = useMutation(api.shows.deleteShow);

  const sampleShow = {
    userId: "jn72w3hcwmnh3npgdwde8yd24n8mtqcq" as Id<"users">,
    name: "Sample Show",
    showDate: "2024-06-01",
    venue: "Sample Venue",
  };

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
      <div id="shows-wrapper" className="flex flex-col gap-4 p-4">
        <div className="top-wrapper flex flex-row justify-between items-center">
          <h3 className="text-lg font-semibold">My shows</h3>
          <Button variant="secondary" onClick={() => addShow(sampleShow)}>
            Add show
          </Button>
        </div>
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
              onDeleteShow={() => deleteShow({ showId: show._id })}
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
      </div>
    </>
  );
};
