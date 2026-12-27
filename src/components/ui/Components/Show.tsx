import { useQuery, useMutation } from "convex/react";
import { useState, useEffect } from "react";

import { Card } from "../card";
import { Button } from "../button";
// import { api } from "../../../../convex/_generated/api";

type ShowProps = {
  id: string;
  title: string;
  date?: string;
  venue?: string;
};

// const shows = useQuery(api.shows.list);

export const Show = ({ id, title, date, venue }: ShowProps) => {
  return (
    <Card>
      <h3>{title}</h3>
      <p>{date}</p>
      <p>{venue}</p>
      <Button className="w-fit">View</Button>
    </Card>
  );
};
