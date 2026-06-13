import { StreamAppLoader } from "@/components/stream/StreamAppLoader";

export default function Home() {
  return (
    <main className="flex h-dvh w-full flex-1 items-center justify-center bg-black">
      <div className="relative h-full w-full max-w-[calc(100dvh*9/16)] overflow-hidden bg-black shadow-2xl sm:aspect-9/16 sm:h-auto sm:max-h-dvh">
        <StreamAppLoader />
      </div>
    </main>
  );
}
