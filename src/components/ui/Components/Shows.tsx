import { useQuery, useMutation } from "convex/react";
import { useState } from "react";
import { MY_USER_ID } from "../../../App";
import { Card } from "../card";
import { Button } from "../button";
import { api } from "../../../../convex/_generated/api";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";
import { Edit, Save, Trash } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import { Input } from "../input";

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

  const handleCreateSet = (name: string): void => {
    createSet({
      userId: MY_USER_ID as Id<"users">,
      showId: showId,
      name: name,
    });
    setSetName("");
    setIsNewDialogOpen(false);
  };

  const createSet = useMutation(api.setLists.createSetList);
  const deleteSet = useMutation(api.setLists.deleteSetList);
  const updateShowName = useMutation(api.shows.updateShowName);
  const setListTracks = useQuery(
    api.setListTracks.getSetListTracksBySetListId,
    selectedSet?._id
      ? { setListId: selectedSet._id as Id<"setlists"> }
      : "skip",
  );

  const [isNewDialogOpen, setIsNewDialogOpen] = useState(false);
  const [setName, setSetName] = useState(title);

  const [showEditButton, setShowEditButton] = useState(true);
  const [showSaveButton, setShowSaveButton] = useState(false);

  return (
    <>
      <Card className="mx-auto w-full max-w-[640px] p-6">
        <div className="flex min-w-0 flex-col items-start gap-2">
          <div
            id="show-top-wrapper"
            className="flex w-full min-w-0 flex-row justify-between gap-8"
          >
            <div
              id="show-info"
              className="flex min-w-0 flex-col items-start justify-around gap-2"
            >
              <h3 className="line-clamp-1 w-full truncate text-lg font-bold">
                {title} {venue && `• ${venue}`} {date && `• ${date}`}
              </h3>
            </div>
            <div id="show-options" className="flex shrink-0 flex-row gap-2">
              {!showEditButton && (
                <Input
                  className="w-80"
                  placeholder="Edit set"
                  value={setName}
                  onChange={(e) => setSetName(e.target.value)}
                />
              )}
              {showSaveButton && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    updateShowName({
                      showId: showId as Id<"shows">,
                      name: setName,
                    });
                    setShowEditButton(true);
                    setShowSaveButton(false);
                  }}
                >
                  <Save />
                </Button>
              )}
              {showEditButton && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setShowEditButton(false);
                    setShowSaveButton(true);
                  }}
                >
                  <Edit className="w-4 h-4" />
                </Button>
              )}

              <Button variant="destructive" onClick={onDeleteShow}>
                {/* <Trash /> */}Delete show
              </Button>
              <Button
                onClick={() => {
                  setSetName("");
                  setIsNewDialogOpen(true);
                }}
                variant="outline"
              >
                Add a set
              </Button>
            </div>
          </div>
          <Dialog open={isNewDialogOpen} onOpenChange={setIsNewDialogOpen}>
            <DialogTrigger>
              {!setLists ||
                (setLists.length === 0 && (
                  <div className="flex flex-col gap-2 items-start">
                    <h4 className="text-md line-clamp-1 truncate font-semibold">
                      No sets for this show
                    </h4>
                    <Button
                      onClick={() => {
                        setSetName("");
                        setIsNewDialogOpen(true);
                      }}
                    >
                      Add a set
                    </Button>
                  </div>
                ))}
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="text-lg font-bold text-primary">
                  Add a new set
                </DialogTitle>
                {/* <DialogDescription>
                  Fill in the details for the new set.
                </DialogDescription> */}
              </DialogHeader>
              <form
                className="flex flex-col gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  createSet({
                    userId: MY_USER_ID as Id<"users">,
                    showId: showId,
                    name: setName,
                  });
                  setIsNewDialogOpen(false);
                }}
              >
                <Input
                  placeholder="Set name"
                  value={setName}
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleCreateSet(setName);
                  }}
                  onChange={(e) => {
                    setSetName(e.target.value);
                  }}
                />
                <Button onClick={() => handleCreateSet(setName)}>
                  Add Set
                </Button>
              </form>
            </DialogContent>
          </Dialog>
          {setLists && (
            <div
              id="set-wrapper"
              className="flex w-full max-w-full flex-row gap-4 overflow-x-auto overflow-y-hidden p-0.5"
            >
              {setLists.map((set) => (
                <Card
                  key={set._id}
                  className="w-56 shrink-0 bg-neutral-100 p-4 gap-2"
                >
                  <p
                    className="text-md line-clamp-1 truncate font-semibold"
                    key={set._id}
                  >
                    {set.name}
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
              ))}
            </div>
          )}
        </div>
      </Card>
    </>
  );
};
