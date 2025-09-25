import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fetchDataQuran } from "@/lib/quran";
import { getUsers } from "@/server/users";

import React from "react";
import Deletedata from "./delete-data";

export default async function Adminstable() {
    const users = await getUsers() // ambil data dari tabel db user di neon
    const dataquran = await fetchDataQuran()
    const pencarinamasurat = (nomorsurat:number) => {
        if (nomorsurat === 0){
            return ('data kosong')
        }
        const namaSurat = dataquran.find((nomornya) =>
            nomornya.nomor === nomorsurat)
        return namaSurat ? namaSurat.namaLatin : 0
    }
  return (
    <Table>
      <TableCaption>Aplikasi Tahfidz Imam Nafi</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Username</TableHead>
          <TableHead>Password</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Nama Surat</TableHead>
          <TableHead>Jumlah Ayat</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Updated At</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell className="font-medium">{user.name}</TableCell>
            <TableCell>{user.username}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{pencarinamasurat(user.surat ?? 0)}</TableCell>
            <TableCell>{user.ayat}</TableCell>
            <TableCell>{user.createdAt.toLocaleString()}</TableCell>
            <TableCell>{user.updatedAt.toLocaleString()}</TableCell>
            <TableCell className="text-right">
                <Deletedata />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
