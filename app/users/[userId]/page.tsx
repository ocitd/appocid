import { notFound } from "next/navigation"

// Correctly return the user data from fetchUser function
async function fetchUser(id: string): Promise<{ name: string; email: string; phone: string; website: string } | null> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!response.ok) {
        return null;  // Handle failed request
    }
    const user = await response.json();
    return user;
}

export default async function UserPage({ params }: { params: Promise<{ userId: string }> }) {
    const { userId } = await params;  // Access the `userId` correctly

    const user = await fetchUser(userId);
    if (!user) {
        notFound();  // Redirect or show a 404 page if no user is found
    }

    return (
        <div>
            <div>User Page</div>
            <h1>{user.name}</h1>
            <p><strong>Email :</strong> {user.email}</p>
            <p><strong>Phone :</strong> {user.phone}</p>
            <a href={`https://${user.website}`} target="_blank">{user.website}</a>
        </div>
    );
}