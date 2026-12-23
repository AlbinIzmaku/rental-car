import Image from "next/image";

export default function CarCard({ car }) {
  const primaryImage =
    car.images?.find((image) => image.isPrimary)?.url || car.images?.[0]?.url;

  return (
    <div className="flex flex-col gap-3 w-full max-w-sm mx-auto bg-gray-800 border border-slate-700 rounded-lg">
      <div className="overflow-hidden rounded-md h-70 flex justify-center items-center">
        {primaryImage ? (
          <Image
            src={primaryImage}
            width={500}
            height={500}
            alt={`${car.brand}`}
            loading="eager"
            className="w-full h-full object-cover"
          />
        ) : (
          <h4 >
            No Image available
          </h4>
        )}
      </div>
      <h3 className="text-center">
        {car.brand}({car.model})
      </h3>

      <h4 className="text-center">€{car.pricePerDay} / day</h4>

      <div className="flex items-center justify-between px-2.5">
        <div className="flex items-center gap-2">
          <Image src="/car.svg" width={24} height={24} alt="Transmission" />
          <span>Model {car.year}</span>
        </div>
        <div className="flex items-center gap-2">
          <Image
            src="/transmission.svg"
            width={24}
            height={24}
            alt="Transmission"
          />
          <span>{car.transmission}</span>
        </div>
        <div className="flex items-center gap-2 ">
          <Image src="/fuel.svg" width={24} height={24} alt="Fuel" />
          <span>{car.fuelType}</span>
        </div>
      </div>
    </div>
  );
}
