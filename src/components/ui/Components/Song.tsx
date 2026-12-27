// import { useQuery, useMutation } from "convex/react";
// import { useState, useEffect } from "react";
// import { api } from "../../../../convex/_generated/api";

import { Card } from "../card";
import { Button } from "../button";
import { Badge } from "../badge";

type SongProps = {
  songId: string;
  title: string;
  artist: string;
  bpm: number;
  musicalKey: string;
  duration: number;
  deleteSong?: (id: string) => void;
};

export const Song = ({
  songId,
  title,
  artist,
  bpm,
  musicalKey,
  duration,
  deleteSong,
}: SongProps) => {
  return (
    <Card className="group">
      <div className="flex flex-col gap-1">
        <pre>ID: {songId}</pre>
        <h3 className="text-2xl">{title}</h3>
        <p className="text-lg text-muted-foreground">{artist}</p>
        <div className="flex flex-row gap-2 align-middle">
          <Badge>{bpm} BPM</Badge>
          <Badge>{musicalKey}</Badge>
          <Badge>{duration} sec</Badge>
          <Button
            className="w-fit invisible group-hover:visible group-focus-within:visible"
            onClick={() => deleteSong?.(songId)}
          >
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
};
