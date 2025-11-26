import NavBar from "@/src/components/header/NavBar";
import TopNav from "@/src/components/header/TopNav";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="">
      <TopNav />
      <NavBar />
      {children}
    </div>
  );
}
