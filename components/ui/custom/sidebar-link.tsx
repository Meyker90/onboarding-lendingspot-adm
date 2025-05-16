import Link from "next/link";

export default function SidebarLink({
  href,
  icon: Icon,
  text,
  active = false,
}: {
  href: string;
  icon: any;
  text: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-3 rounded-md ${
        active
          ? "bg-primary/10 text-primary font-medium"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      <Icon size={20} />
      <span className="text-md">{text}</span>
    </Link>
  );
}
