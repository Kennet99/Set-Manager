import { api } from "../../../../convex/_generated/api";
import { useQuery } from "convex/react";
import { Navbar } from "./Navbar";
import { useState } from "react";
import { NewSongDialog } from "./NewSong";
import { Show } from "./Show";

export const HomePage = () => {
  const shows = useQuery(api.shows.getShows);
  return (
    <>
      <h3>My shows</h3>
      {shows &&
        shows.map((show) => (
          <Show
            key={show._id}
            id={show._id}
            title={show.name}
            date={show.showDate}
            venue={show.venue}
          />
        ))}
    </>
  );
};
