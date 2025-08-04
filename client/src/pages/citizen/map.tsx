import CitizenLayout from "@/components/citizen-layout";
import AirQualityMap from "@/components/air-quality-map";

export default function CitizenMap() {
  return (
    <CitizenLayout>
      <div className="p-4">
        <AirQualityMap />
      </div>
    </CitizenLayout>
  );
}
