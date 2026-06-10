export default function VehiclePolicyModal() {
  return (
    <div className="bg-white p-6 rounded-2xl">
      <h2 className="text-xl font-semibold mb-4">
        Add Vehicle Policy
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <input
          placeholder="Client Name"
          className="border rounded-xl p-3"
        />

        <input
          placeholder="Vehicle Number"
          className="border rounded-xl p-3"
        />

        <input
          placeholder="Vehicle Type"
          className="border rounded-xl p-3"
        />

        <input
          placeholder="Policy Number"
          className="border rounded-xl p-3"
        />

        <input
          placeholder="Premium Amount"
          className="border rounded-xl p-3"
        />

      </div>

      <button className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-xl">
        Save Policy
      </button>
    </div>
  );
}