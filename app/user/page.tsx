import UserForm from "@/components/forms/user-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import UsersTable from "@/components/users-table"
import { UserPlus } from "lucide-react"

export default function UserPage() {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-24">
      <h1 className="text-2xl font-bold">data hafalan quran santri</h1>
      <Dialog modal={false}>
        <DialogTrigger asChild>
          <Button>
            tambah data santri <UserPlus className="size-4" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah data santri</DialogTitle>
            <DialogDescription>
              Penambahan data akan otomatis menambahkan data ke database.
              Pastikan data yang dimasukkan sudah benar.
            </DialogDescription>
            <UserForm />
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <UsersTable />  
    </div>
  )
}