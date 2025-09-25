type Joke = {
  type: "single" | "twopart"
  category: string
  joke?: string
  setup?: string
  delivery?: string
}

async function fetchJokes(): Promise<Joke[]> {
  const res = await fetch("https://v2.jokeapi.dev/joke/Programming?amount=10", {
    cache: "no-store",
  })

  const data = await res.json()

  if (!res.ok || data.error) {
    return []
  }

  return data.jokes
}

export default async function JokeListPage() {
  const jokes = await fetchJokes()

  return (
    <div>
      <h1>10 Programming Jokes</h1>
      <ul>
        {jokes.map((joke, index) => (
          <li>
            <p className="mt-5">{joke.category}</p>
            {joke.type === "single" ? (
              <p>{joke.joke}</p>
            ) : (
              <>
                <p><strong>{joke.setup}</strong></p>
                <p>{joke.delivery}</p>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}