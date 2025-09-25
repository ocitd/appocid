"use client";

import { useTransition } from "react";
import { Pin, PinOff } from "lucide-react";
import { Button } from "./button";

type Props = {
  userId: number;
  isPinned: boolean;
};

export default function PinUserButton({ userId, isPinned }: Props) {
  const [isPending, startTransition] = useTransition();

  const togglePin = async () => {
    startTransition(async () => {
      await fetch(`/api/users/${userId}/pin`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPinned: !isPinned }),
      });
      window.location.reload();
    });
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={togglePin}
      disabled={isPending}
      title={isPinned ? "Unpin Santri" : "Pin Santri"}
    >
      {isPinned ? (
        <Pin className="size-4 text-yellow-500" />
      ) : (
        <PinOff className="size-4 text-gray-400" />
      )}
    </Button>
  );
}
