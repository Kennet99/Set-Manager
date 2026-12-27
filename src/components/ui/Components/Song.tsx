import { Card } from "../card";
import { Button } from "../button";
import { Badge } from "../badge";

// type SongOptionType = "standalone" | "track" | "mini";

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
  duration: number;
  cueIn?: string;
  cueOut?: string;
  SongOptionType: SongOptionTypeEnum;
  deleteSong?: (id: string) => void;
};

const songOptionType = (SongOptionType: SongOptionTypeEnum) => {
  {
    switch (SongOptionType) {
      case SongOptionTypeEnum.Standalone:
        return <Badge>Standalone</Badge>;
      case SongOptionTypeEnum.Track:
        return <Badge variant="secondary">Track</Badge>;
      case SongOptionTypeEnum.Mini:
        return <Badge variant="outline">Mini</Badge>;
      default:
        return null;
    }
  }
};

export const Song = ({
  songId,
  title,
  artist,
  bpm,
  musicalKey,
  duration,
  cueIn,
  cueOut,
  SongOptionType,
  deleteSong,
}: SongProps) => {
  return (
    <Card className="group">
      <div className="flex flex-col gap-1">
        <pre>ID: {songId}</pre>
        {<h3 className="text-2xl">{title}</h3>}
        <p className="text-lg text-muted-foreground">{artist}</p>
        <div className="flex flex-row gap-2 align-middle">
          <Badge>{bpm} BPM</Badge>
          <Badge>{musicalKey}</Badge>
          <Badge>{duration} sec</Badge>
          {cueIn !== undefined && <Badge>Cue In: {cueIn}</Badge>}
          {cueOut !== undefined && <Badge>Cue Out: {cueOut}</Badge>}
          {songOptionType(SongOptionType)}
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
