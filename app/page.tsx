import Image from "next/image";
import Login from "./screens/Login";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4">
      <Login />
    </div>
  );
}
