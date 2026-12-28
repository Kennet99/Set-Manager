import { useQuery, useMutation } from "convex/react";
import { Card } from "../card";
import { Button } from "../button";
import { api } from "../../../../convex/_generated/api";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";
import { Trash } from "lucide-react";

type ShowProps = {
  showId: Id<"shows">;
  title: string;
  date?: string;
  venue?: string;
  selectedSet: Doc<"setlists"> | null;
  setSelectedSet: (setId: Doc<"setlists"> | null) => void;
  navigateToSelectedSet: (setId: Id<"setlists">) => void;
  onDeleteShow: () => void;
};

export const Show = ({
  showId,
  title,
  date,
  venue,
  selectedSet,
  setSelectedSet,
  navigateToSelectedSet,
  onDeleteShow,
}: ShowProps) => {
  const setLists = useQuery(api.setLists.getSetListsByShowId, {
    showId: showId,
  });

  const handleSetSelectedSet = (setId: Doc<"setlists">) => {
    // setSelectedSet(null);
    setSelectedSet(setId);
    navigateToSelectedSet(setId._id);
  };

  const deleteSet = useMutation(api.setLists.deleteSetList);

  return (
    <>
      <Card className="p-6">
        <div className="flex flex-col gap-2 items-start">
          <div
            id="show-top-wrapper"
            className="flex flex-row justify-between items-center"
          >
            <div id="show-info" className="flex flex-col gap-2 items-start">
              <h3 className="text-lg font-bold">
                {title} • {showId}
              </h3>
              {date && <p>{date}</p>}
              {venue && <p>{venue}</p>}
            </div>
            <Button variant="destructive" onClick={onDeleteShow}>
              <Trash />
            </Button>
          </div>
          {setLists && (
            <h4 className="text-md font-semibold">Sets for this show</h4>
          )}
          <div className="flex flex-row gap-8">
            {setLists &&
              setLists.map((set) => (
                <div key={set._id}>
                  <Card className="p-4">
                    <p key={set._id}>
                      {set.name} • {set._id}
                    </p>
                    <div className="flex flex-row gap-2 justify-between">
                      <Button
                        variant="destructive"
                        className="w-fit"
                        onClick={() => deleteSet({ setListId: set._id })}
                      >
                        <Trash />
                      </Button>
                      <Button
                        className="w-fit"
                        onClick={() => {
                          handleSetSelectedSet(set);
                        }}
                      >
                        View set
                      </Button>
                    </div>
                  </Card>
                </div>
              ))}
          </div>
        </div>
      </Card>
    </>
  );
};
