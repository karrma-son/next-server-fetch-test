export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className = "h-dvh bg-linear-to-br/decreasing from-stone-900 to-gray-900  p-8 font-serif">
      <h1 className="font-bold text-4xl flex justify-center mt-1 mb-4 bg-clip-text text-transparent bg-linear-to-tr from-lime-800 to-lime-950">Dashboard</h1>
      <nav className="flex flex-row justify-center mt-1">
        <a href="/dashboard/stats" className=" p-2 border-2 border-lime-950 rounded-lg hover:bg-lime-800">Stats</a>
      </nav>

      <div className = "flex justify-center mt-1">
        {children}
      </div>
       
  <nav className="flex  justify-center mt-10">
    <a href="./" className="p-1  border-2 bg-linear-to-t from-stone-800 to-stone-950 border-stone-700 rounded-lg hover:text-2xl ">Home</a>
  </nav>
    </main>
  );
}
