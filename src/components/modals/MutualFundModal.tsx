export default function MutualFundModal() {
  return (
    <div className="bg-white p-6 rounded-2xl">
      <h2 className="text-xl font-semibold mb-4">
        Add Mutual Fund Investment
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <input
          placeholder="Client Name"
          className="border rounded-xl p-3"
        />

        <input
          placeholder="AMC Name"
          className="border rounded-xl p-3"
        />

        <input
          placeholder="Folio Number"
          className="border rounded-xl p-3"
        />

        <input
          placeholder="Investment Amount"
          className="border rounded-xl p-3"
        />

        <input
          placeholder="SIP Amount"
          className="border rounded-xl p-3"
        />

        <input
          placeholder="Risk Profile"
          className="border rounded-xl p-3"
        />

      </div>

      <button className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-xl">
        Save Investment
      </button>
    </div>
  );
}