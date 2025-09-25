"use client"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { User } from "@/db/schema"
import { createUser, updateUser } from "@/server/users"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { use, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { email, z } from "zod"
import DropdownSurat from "../combobox/dropdown-surat"
import { DropdownAyat } from "../combobox/dropdown-ayat"

interface TipeDataSchemaUser {
    user?:User
}

const formSchema = z.object({
  username: z.string().min(2).max(50),
  email: z.email(),
  password: z.string().min(6).max(50),
  surat: z.number(),
  ayat: z.number(),
//   minumHariIni: z.number(),
})

export default function UserForm(
    {user}:TipeDataSchemaUser
) {
    const router = useRouter() // ini adalah untuk refresh halaman setelah submit secara otomatis
    const [isloading, setIsLoading] = useState(false) // mencegah form submit berkali-kali. isloading adalah nama keadaan, setIsLoading adalah fungsi untuk mengatur keadaan tersebut
    // 1. Create a form instance with the schema.
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { // default values
        username: user?.username || "", // mengambil data username jika ada
        email: user?.email || "", // mengambil data email jika ada
        password: user?.password || "", // mengambil data password jika ada
        surat: user?.surat || 1, // mengambil data surat jika ada
        ayat: user?.ayat || 1, // mengambil data ayat jika ada
        // minumHariIni: user?.minumHariIni || 0, // mengambil data minumHariIni jika ada
        },
    })
    
    // 2. Define a submit handler.
     async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true)
        try {
            const userData = {
                ...values,
                noSurat: values.surat, // ✅ FIX: menyesuaikan dengan schema User
            }

            if(user) {
                await updateUser({
                    ...userData,
                    id: user.id,
                })
            } else {
                await createUser(userData)
            }
            form.reset(values)
            toast.success(`alhamdulillah, ${user?"mengupdate":"menambahkan"} data telah berhasil`)
            router.refresh()
            setIsLoading(false)
        } catch (error) {
            toast.error(`ada kesalahan saat  ${user?"mengupdate":"menambahkan"} data, silahkan di cek lagi`)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-8">
            <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                    <Input placeholder="username" {...field} />
                </FormControl>
                {/* <FormDescription>
                    This is your public display name.
                </FormDescription> */}
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                    <Input placeholder="email" {...field} />
                </FormControl>
                {/* <FormDescription>
                    This is your public display name.
                </FormDescription> */}
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                    <Input placeholder="password" {...field} />
                </FormControl>
                {/* <FormDescription>
                    This is your public display name.
                </FormDescription> */}
                <FormMessage />
                </FormItem>
            )}
            />
            {/* <FormField
            control={form.control}
            name="minumHariIni"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Minum/Gelas</FormLabel>
                <FormControl>
                    <Input placeholder="minum/gelas" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            /> */}
            <div className="flex justify-between">
            <FormField
            control={form.control}
            name="surat"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Surah</FormLabel>
                <FormControl>
                    <DropdownSurat 
                        suratTerpilih={field.value?.toString() || "1"} // agar defaultnya di pilih 1
                        suratYgBerubah={(nomorsurat) => {
                            const nosuratforneon = parseInt(nomorsurat)
                            field.onChange(nosuratforneon)
                        }}
                    />
                </FormControl>
                {/* <FormDescription>
                    This is your public display name.
                </FormDescription> */}
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="ayat"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Ayat</FormLabel>
                <FormControl>
                    <DropdownAyat 
                        valueSurat={form.watch("surat")?.toString() || ""} // agar defaultnya di pilih 1
                        ayatTerpilih={field.value?.toString() || ""} // agar defaultnya di pilih 1
                        ayatYgBerubah={field.onChange}
                    />
                </FormControl>
                {/* <FormDescription>
                    This is your public display name.
                </FormDescription> */}
                <FormMessage />
                </FormItem>
            )}
            />
            </div>
            <Button disabled={isloading} type="submit">
                {isloading ? (<Loader2 className="size-4 animate-spin" />) : (
                    `${user ? "Update" : "Tambah"} Santri`
                )}
            </Button>
        </form>
        </Form>
    )
}