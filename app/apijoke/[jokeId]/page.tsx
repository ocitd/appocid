async function fetchDataJoke(id: string) {
    const response = await fetch(`https://v2.jokeapi.dev/joke/Any?idRange=${id}`)
    const dataJoke = await response.json()
    return dataJoke
}

export default async function DaftarJoke(
    {params}:{params:Promise<{ jokeld: string }>}
) {
    const { jokeld } = await params;
    const informasiJoke = await fetchDataJoke(jokeld);

    return (
        <div>
            <h1>{informasiJoke.category}</h1>
            <h2>{informasiJoke.joke}</h2>
        </div>
    );
}