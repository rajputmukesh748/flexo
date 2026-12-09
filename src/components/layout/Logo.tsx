import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2.5">
      <Image src="/logo.png" alt="" width={36} height={36} className="rounded-[10px]" priority />
      <span className="text-lg font-bold tracking-tight">
        Flex<span className="text-primary">o</span>
      </span>
    </Link>
  );
}
