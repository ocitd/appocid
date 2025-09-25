"use client"

import * as React from "react"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { fetchDataQuran } from "@/lib/quran"

export function DropdownAyat(
    {valueSurat,ayatTerpilih,ayatYgBerubah}:{
        valueSurat:string
        ayatTerpilih:string
        ayatYgBerubah:(value:number) => void // ini maksudnya buat ngirim value ayat pada combobox ke form
    }
) {
    const [open, setOpen] = React.useState(false)
    const [value, setValue] = React.useState("")
    const [opsiAyat, setopsiAyat] = React.useState<number[]>([]) // menyesuaikan value dan label agar ber object array []
/*
bentuk umum useEffect dgn api
1. buat fungsi yang hanya dipanggil sekali:
    misalnya getData()
        di dalamnya:
            -variabel pemanggilan api
            -perintah mengolah data api tersebut

2. panggil agar tereksekusi sekali ketika rendering di browser
*/
    React.useEffect(() => {
        const getData = async () => {
            const data = await fetchDataQuran()
            const surat = data.find((nomorcomboboxsurat) =>
                nomorcomboboxsurat.nomor.toString() === valueSurat
            )
            if (surat) {
                setopsiAyat(Array.from({ length: surat.jumlahAyat }, (_, i) => i + 1))
            }
        }
        if (valueSurat) getData()
    }, [valueSurat]) // khusus untuk yang bergantung pada komponen lain

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {ayatTerpilih ? `Ayat ${ayatTerpilih}` : "Pilih ayat..."}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="ayat..." />
          <CommandList>
            <CommandEmpty>pilih surat dulu.</CommandEmpty>
            <CommandGroup>
              {opsiAyat.map((ayat) => (
                <CommandItem
                  key={ayat}
                  value={ayat.toString()}
                  onSelect={(currentValue) => {
                    const valueangka = parseInt(currentValue, 10)
                    ayatYgBerubah(valueangka)
                    setOpen(false)
                  }}
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4",
                      ayatTerpilih === ayat.toString() ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {`ayat ${ayat}`}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}