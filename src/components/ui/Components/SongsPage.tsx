import { Navbar } from "./Navbar";
import { Song } from "./Song";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { api } from "../../../../convex/_generated/api";
import { Button } from "../button";
import { NewSongDialog } from "./NewSong";

export const SongsPage = () => {
  const tracks = useQuery(api.tracks.getTracks);
  const deleteTrack = useMutation(api.tracks.deleteTrack);
  return (
    <>
      {tracks &&
        tracks.map((track) => {
          const {
            _id: trackId,
            title,
            artist,
            bpm,
            musicalKey,
            durationMs,
          } = track;
          return (
            <Song
              key={trackId}
              songId={trackId}
              title={title}
              artist={artist}
              bpm={bpm}
              musicalKey={musicalKey}
              duration={durationMs}
              deleteSong={() => deleteTrack({ trackId })}
            />
          );
        })}
    </>
  );
};
