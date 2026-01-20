import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-[#222]">
      <Link href={"/appPreview"}>prueba</Link>
    </div>
  );
}
