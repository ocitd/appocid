"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { deleteUser } from "@/server/users";
import { useRouter } from "next/navigation";

export default function Deletedata(userId: string) {
    const [isloading, setIsLoading] = useState(false);

    const [isOpen, setisOpen] = useState(false);
    const router = useRouter();
    const hapusdata = async () => {
        try {
            setIsLoading(true);
            await deleteUser(userId);
            toast.success("Berhasil dihapus");
            setisOpen(false); // menutup dialog
            router.refresh(); // refresh secara otomatis
        } catch (error) {
            console.error(error);
            toast.error("error ngab");
        } finally {
            setIsLoading(false);
        }
    }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost">
          <Trash2 className="size-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </DialogDescription>
          <Button variant="destructive">Delete</Button>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
