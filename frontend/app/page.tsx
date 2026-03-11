import Home from "./components/home";
import Navbar from "./components/navbar";

export default function Page() {
  return (
    <>
    <Navbar/>
    <main className=" grid place-items-center h-screen w-full bg-gray-200 px-8 py-6">
      <Home/>
    </main>
    </>
  );
}