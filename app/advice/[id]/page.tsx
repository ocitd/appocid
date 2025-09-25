type TipeDataRouteDinamis = {
    id: string
}
type tipeUrutan = string
type tipeData = {
    slip : {
        id: number,
        advice: string,
    }
}

async function FetchAdvice(id: tipeUrutan) {
    const response = await fetch(`https://api.adviceslip.com/advice/${id}`)
    const dataAdvice: tipeData = await response.json()
    return dataAdvice.slip;
}

export default async function SurahPage(
    { params }: { params: TipeDataRouteDinamis }
) {
    const { id } = await params;
    const infoHasilFetch = await FetchAdvice(id);
    return (
        <div>
            <p>Nomor: {infoHasilFetch.id}</p>
            <h1>{infoHasilFetch.advice}</h1>
        </div>
    );
}