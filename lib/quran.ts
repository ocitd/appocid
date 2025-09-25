// ts untuk yang siap pakai, bukan untuk menampilkan komponen
// pr= translate value data kolom nama surat menjadi nama latin dari fetchquranapi
// form create maupun edit ditambah input 
export async function fetchDataQuran():
Promise<{
    nomor:number
    namaLatin:string
    jumlahAyat:number
}[]> // agar 
{
    const res = await fetch("https://equran.id/api/v2/surat")
    const json = await res.json()
    return json.data
}