import Link from "next/link";
import Image from "next/image";

const Header = ({ title }: { title: string }) => {
  return (
    <header className="flex items-center border-b shadow-lg p-2 justify-between">
      <h1 className="font-bold text-xl">{title} dashboard</h1>
    </header>
  );
};

export default Header;
