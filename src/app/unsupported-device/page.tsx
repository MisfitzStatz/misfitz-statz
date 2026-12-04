import Image from "next/image";

export default function UnsupportedDevicePage() {
return (
<main className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B0F19] text-white px-6 text-center">
  <Image
    src="/blocked.png"
    alt="Unsupported Device"
    width={450}
    height={450}
    priority
  />

  <h1 className="mt-8 text-4xl font-black">
    Mobile & Tablet Access Blocked
  </h1>
  <p className="mt-4 max-w-xl text-white/70">
    Mobile and tablet access is currently unavailable.
    Please use a desktop browser to access Misfitz Statz.
  </p>
  <p className="mt-3 text-sm text-white/50">
    Stay tuned.
  </p>
</main>
);
}