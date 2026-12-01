import Image from "next/image";

// The Fyizan logo: the supplied artwork on a transparent background
// (public/logo.png).
export function LogoMark() {
  return <Image src="/logo.png" alt="" width={34} height={34} priority />;
}
