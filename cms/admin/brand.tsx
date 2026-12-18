import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/cms/content";

// The practice's logo and name in the admin: header icon, login graphic and the top of the sidebar.

const LOGO = "/images/logo-brain.png"; // 43 × 36

/** Replaces Payload's mark in the header (home link of the breadcrumb). */
export function Icon() {
  return <Image src={LOGO} alt="" width={22} height={18} style={{ display: "block" }} />;
}

/** Replaces Payload's logo on its own screens (e.g. "create first user"). */
export async function Logo() {
  const { site } = await getContent("website");
  return (
    <span data-theme="therapy" className="tw:flex tw:items-center tw:gap-3 tw:bg-transparent">
      <Image src={LOGO} alt="" width={48} height={40} />
      <span className="tw:font-display tw:text-2xl">{site.brand}</span>
    </span>
  );
}

/** Logo + name above the menu; links to the start page. */
export async function NavBrand() {
  const { site } = await getContent("website");
  return (
    <Link
      href="/admin"
      data-theme="therapy"
      className="tw:mb-6 tw:-ml-1 tw:flex tw:items-center tw:gap-2.5 tw:rounded-box tw:bg-transparent tw:py-1 tw:text-base-content tw:no-underline"
    >
      <Image src={LOGO} alt="" width={36} height={30} />
      <span className="tw:font-display tw:text-lg tw:leading-tight">{site.brand}</span>
    </Link>
  );
}
