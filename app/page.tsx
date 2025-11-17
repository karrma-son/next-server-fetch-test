import Link from "next/link";

export default function Home() {
  return  <div className=" animate-pulse m-auto mt-32 w-240 p-4 flex text-center border-4 border-stone-800 rounded-4xl bg-linear-to-r/decreasing from-lime-900 bg-emerald-600 justify-center"> 
  <Link className="bg-clip-text text-shadow-lg text-transparent -bg-linear-180 to-gray-900 rounded-4xl text-9xl hover:bg-linear-to-r from-lime-900 backdrop-blur-lg "
        href={{
        pathname: '/dashboard',
        query: { name: 'dashboard' },
      }}
    >
      Dashboard
    </Link>
  </div>;
}
