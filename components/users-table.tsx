import { getUsers } from "@/server/users";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "./ui/button";
import { Ghost, Pencil } from "lucide-react";
import UserForm from "./forms/user-form";
import DeleteUserButton from "./ui/delete-user-btn";
import { fetchDataQuran } from "@/lib/quran";
export default async function UsersTable(){
    const users = await getUsers() // ambil semua data users
    const dataQuran = await fetchDataQuran() // mendapatkan data api quran ke table
    const pencariNamaSurat = (nomorSurat:number) => { // fungsi yg digunakan untuk mengolah data berdasarkan 
        if (nomorSurat === 0){
            return ('data kosong')
        }
        const namaSurat = dataQuran.find((nomornya) =>
            nomornya.nomor === nomorSurat)
        return namaSurat ? namaSurat.namaLatin : 0
    }
    return(
        <Table>
            <TableCaption>Data Hafalan Al-Quran Santri.</TableCaption>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[100px]">Username</TableHead>
                <TableHead>Password</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Nama Surat</TableHead>
                <TableHead>Jumlah Ayat</TableHead>
                <TableHead>Minum Hari Ini</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>Updated At</TableHead>
                <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {users.map((user) => (
                <TableRow key={user.id}>
                <TableCell className="font-medium">{user.username}</TableCell>
                <TableCell>{user.password}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{pencariNamaSurat(user.surat ?? 0)}</TableCell>
                <TableCell>{user.ayat}</TableCell>
                <TableCell>{/*{user.minum_hari_ini}*/} Gelas</TableCell>
                <TableCell>{user.createdAt ? user.createdAt.toLocaleString() : ""}</TableCell>
                <TableCell>{user.updatedAt ? user.updatedAt.toLocaleString() : ""}</TableCell>
                <TableCell className="text-right"> 
                    <Dialog modal={false}>
                    <DialogTrigger>
                        <Button variant="ghost">
                            <Pencil className="size-4" />
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                        <DialogTitle>Ubah Data Santri</DialogTitle>
                        <UserForm user={user} />
                        </DialogHeader>
                    </DialogContent>
                    </Dialog>
                    <DeleteUserButton userId={user.id} />
                </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}