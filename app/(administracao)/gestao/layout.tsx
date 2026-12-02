import Header from "@/app/components/header";

export default async function CityLayout({ 
  children, 
}: {
  children: React.ReactNode;

}) {

  return (
    <div className="min-h-screen flex flex-col">
      <Header/>

      <main>{children}</main>
    </div>
  );
}