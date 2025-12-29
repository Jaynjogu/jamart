import ProductsList from "@/components/ProductsList";

export default function HomePage() {
  return (
    <main className="container py-6">
      <h1 className="text-2xl font-bold mb-6">
        🛒 Flash Sales & Top Deals
      </h1>

      <ProductsList />
    </main>
  );
}
