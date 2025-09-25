// param dari URL [nomorsurat]
type TipeDataRouteDinamis = {
    nomorsurat: string
}

// alias string untuk nomor
type tipeUrutan = string

// struktur data dari API
type tipeData = {
    data: {
        nomor: number
        jumlahAyat: number
        namaLatin: string
    }
}

// ambil data API eQuran
async function FetchQuran(nomorUrut: tipeUrutan) {
    const response = await fetch(`https://equran.id/api/v2/surat/${nomorUrut}`)
    const dataSurat: tipeData = await response.json()
    return dataSurat.data
}

// halaman dinamis /surah/[nomorsurat]
export default async function SurahPage(
    { params }: { params: TipeDataRouteDinamis }
) {
    const { nomorsurat } = params // ambil dari URL
    const infoHasilFetch = await FetchQuran(nomorsurat) // ambil data dari API

    return (
        <div>
            <h1>Surah {infoHasilFetch.namaLatin}</h1>         {/* nama surat */}
            <p>Nomor: {infoHasilFetch.nomor}</p>              {/* nomor surat */}
            <p>Jumlah Ayat: {infoHasilFetch.jumlahAyat}</p>   {/* total ayat */}
        </div>
    )
}