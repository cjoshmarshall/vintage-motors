export default function Footer() {
  const today = new Date();

  return (
    <div className="pb-4 text-center font-bold">
      @{today.getFullYear()} Vintage Motors Rentals
    </div>
  );
}
