import Image from "next/image";

// The Fyizan logo: white mark on its blue tile (public/logo.png).
export function LogoMark() {
  return <Image src="/logo.png" alt="" width={34} height={34} priority style={{ borderRadius: 9 }} />;
}
