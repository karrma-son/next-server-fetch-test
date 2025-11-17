export default async function StatsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <section>
      <h2>Stats</h2>
      <p>Total Users: {users.length}</p>
    </section>
  );
}
