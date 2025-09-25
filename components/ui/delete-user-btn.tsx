// cara merecovery file gmn?
"use client"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { deleteUser } from "@/server/users"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import { Button } from "./button"
import { Loader2, Trash2 } from "lucide-react"

type TipeDataIdUserDB = {
    userId:string
}

export default function DeleteUserButton(
    {userId} : TipeDataIdUserDB
){
    const [isloading,setIsLoading] = useState(false)
    const [isOpen, setisOpen] = useState(false)
    const router = useRouter()
    const handleDelete = async()=>{
        try {
            setIsLoading(true)
            await deleteUser(userId)
            toast.success("Berhasil dihapus")
            setisOpen(false) // menutup dialog
            router.refresh() // refresh secara otomatis
        } catch (error) {
            console.log(error)
            toast.error("error ngab")
        } finally {
            setIsLoading(false)
        }
    }
    return (
        <Dialog open={isOpen} onOpenChange={setisOpen}>
        <DialogTrigger asChild>
            <Button variant="ghost">
                <Trash2 className="size-4" />
            </Button>
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
            <DialogTitle>yakin kaga nih?</DialogTitle>
            <DialogDescription>
                data tidak bisa dipulihkan
            </DialogDescription>
            <Button
                variant="destructive"
                disabled={isloading}
                onClick={handleDelete}
            >
                {isloading?<Loader2 className="size-4 animate-spin" />:"delete"}
            </Button>
            </DialogHeader>
        </DialogContent>
        </Dialog>
    )
}