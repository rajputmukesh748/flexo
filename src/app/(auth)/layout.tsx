import Image from "next/image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-3">
          <Image src="/logo.png" alt="Flexo" width={64} height={64} className="rounded-2xl" priority />
          <p className="text-sm text-muted">Your personal AI fitness coach</p>
        </div>
        <div className="rounded-card border border-line bg-white p-6 shadow-sm">{children}</div>
      </div>
    </div>
  );
}
