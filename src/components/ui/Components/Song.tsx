import { useQuery, useMutation } from "convex/react";
import { useState, useEffect } from "react";

import { Card } from "../card";
import { Button } from "../button";
// import { api } from "../../../../convex/_generated/api";

type SongProps = {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  musicalKey: string;
  duration: number;
  deleteSong: (id: string) => void;
};

// const shows = useQuery(api.shows.list);

export const Song = ({
  id,
  title,
  artist,
  bpm,
  musicalKey,
  duration,
  deleteSong,
}: SongProps) => {
  return (
    <Card>
      <pre>GUID: {id}</pre>
      <h3 className="text-2xl">{title}</h3>
      <p className="text-lg">{artist}</p>
      <p>{bpm}</p>
      <p>{musicalKey}</p>
      <p>{duration}</p>
      <Button className="w-fit" onClick={() => deleteSong(id)}>
        Delete
      </Button>
    </Card>
  );
};
