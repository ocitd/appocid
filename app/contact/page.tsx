// "use client";

import ContactButton from "../../components/btn";

type Post = {
  id: number;
  title: string;
  body: string;
};

// asynchronous component berfungsi untuk menampilkan data dari api sekaligus untuk menampilkan isi website &server component bersamaan
// use client digunakan untuk menandai komponen ini sebagai komponen client, berbeda dengan komponen server yang merupakan default di Next.js
export default async function ContactPage() {
  console.log("contact page loaded");
  // response = mentahan api dari
  // await digunakan untuk menunggu hasil dari fetch sebelum melanjutkan eksekusi kode
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  // fetch masih mentahannya aja, belum diubah menjadi json
  const posts: Post[] = await response.json();
  console.log(posts);
  return (
    <div>
      {/*ciri ciri komponen modular adalah hanya memiliki 1 tag*/}
      <ContactButton />
      <h1>Contact us</h1>
      <h1>Post Title List</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
