/*
API geografis, suhu, zona waktu, mata uang
    cara menampilkan data spesifik dari API ke aplikasi nextjs
praktek membuat aplikasi fullstack di nextjs:
    setup database:
        schema database:
            pembuatan tabel data
*/
type TipeDataParameter = {
    nameArea: string;
}

async function fetchDataArea(namaArea: string) {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${namaArea}&format=json&addressdetails=1`,{
        headers: {
            'Accept-Language': 'en'
        }
    })
    const dataArea = await response.json();
    console.log('HASIL FETCH:', JSON.stringify(dataArea[0], null, 2));
    return {
        lat: dataArea[0].lat,
        lon: dataArea[0].lon,
        display_name: dataArea[0].display_name,
        country_code: dataArea[0].address.country_code,
        country: dataArea[0].address.country
    }
}

async function fetchDataCuaca(lat: string, lon: string) {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`)
    const dataMeteo = await response.json()
    return dataMeteo.current_weather
}

async function fetchWaktu(lat: string, lon: string) {
  const response = await fetch(`https://timeapi.io/api/Time/current/coordinate?latitude=${lat}&longitude=${lon}`)
  const waktuData = await response.json()
  return waktuData
}

async function fetchDataMataUang(country_code: string) {
    const response = await fetch(`https://restcountries.com/v3.1/alpha/${country_code}`)
    const dataMataUang = await response.json()
    const currencies = dataMataUang[0].currencies
    const currencyKey = Object.keys(currencies)[0]
    return {
        code:currencyKey,
        symbol:currencies[currencyKey].symbol,
        name:currencies[currencyKey].name,
    }
}

async function fetchKurs(currencyCode: string) {
    if (currencyCode === "IDR") {
        return { rate: 1, base: "IDR" };
    }
    const response = await fetch(`https://api.frankfurter.app/latest?from=${currencyCode}&to=IDR`);
    const kursData = await response.json();
    return {
        rate: kursData.rates.IDR,
        base: currencyCode,
    };
}

export default async function WilayahPage(
    { params }: { params: Promise<TipeDataParameter> }
) {
    const { nameArea } = await params
    const loc = await fetchDataArea(nameArea)
    const cuaca = await fetchDataCuaca(loc.lat, loc.lon)
    const mataUang = await fetchDataMataUang(loc.country_code)
    const waktu = await fetchWaktu(loc.lat, loc.lon)
    const kurs = await fetchKurs(mataUang.code)
    return (
        <div>
            <h1>informasi Wilayah: {loc.display_name}</h1>
            <h3>koordinat Bumi: {loc.lat}, {loc.lon}</h3>
            <h3>Keadaan Cuaca: {cuaca.temperature}°C</h3>
            <h3>kecepatan angin: {cuaca.windspeed} km/h</h3>
            <h3>country code: {loc.country_code}</h3>
            <h3>mata uang: {mataUang.name}</h3>
            <h3>tanggal: {waktu.date} Jam : {waktu.time}</h3>
            <h3>convert to idr: {kurs.rate}</h3>
        </div>
    )
}