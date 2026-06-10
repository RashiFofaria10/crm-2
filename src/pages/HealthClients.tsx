import { Search, Download, Eye } from "lucide-react";
import { insuranceClients } from "../data/insuranceClients";

export default function HealthClients() {
  const healthClients = insuranceClients;

  const totalPremium = healthClients.reduce(
    (sum, client) => sum + client.premium,
    0
  );

  const totalCommission = healthClients.reduce(
    (sum, client) => sum + client.commission,
    0
  );

  const activePolicies = healthClients.filter(
    (client) => client.status === "Active"
  ).length;

  return (
    <div className="p-8 bg-slate-50 min-h-screen">

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            Health Insurance
          </h1>

          <p className="text-slate-500 mt-1 text-sm">
            Manage all health insurance clients
          </p>
        </div>

        <div className="flex gap-3">

          <button
            className="
              bg-white
              border
              border-slate-200
              px-4
              py-2
              rounded-xl
              text-sm
              flex
              items-center
              gap-2
            "
          >
            <Download size={16} />
            Export
          </button>

          <button
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-5
              py-2
              rounded-xl
              text-sm
            "
          >
            + Add Policy
          </button>

        </div>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Total Policies
          </p>

          <h2 className="text-2xl font-bold mt-2">
            {healthClients.length}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Active Policies
          </p>

          <h2 className="text-2xl font-bold mt-2">
            {activePolicies}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Total Premium
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹{totalPremium.toLocaleString()}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Total Commission
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹{totalCommission.toLocaleString()}
          </h2>
        </div>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">

        <div className="relative max-w-md">

          <Search
            size={18}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            placeholder="Search client..."
            className="
              w-full
              border
              border-slate-200
              rounded-xl
              pl-10
              pr-4
              py-2
              text-sm
            "
          />

        </div>

      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-50">

            <tr>

              <th className="p-4 text-left text-xs">
                Client
              </th>

              <th className="p-4 text-left text-xs">
                Phone
              </th>

              <th className="p-4 text-left text-xs">
                Policy No
              </th>

              <th className="p-4 text-left text-xs">
                Company
              </th>

              <th className="p-4 text-left text-xs">
                Members
              </th>

              <th className="p-4 text-left text-xs">
                Premium
              </th>

              <th className="p-4 text-left text-xs">
                Commission
              </th>

              <th className="p-4 text-left text-xs">
                Renewal
              </th>

              <th className="p-4 text-left text-xs">
                Status
              </th>

              <th className="p-4 text-left text-xs">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {healthClients.map((client) => (

              <tr
                key={client.id}
                className="border-t border-slate-100"
              >

                <td className="p-4 font-medium text-sm">
                  {client.client}
                </td>

                <td className="p-4 text-sm">
                  {client.phone}
                </td>

                <td className="p-4 text-sm">
                  {client.policyNo}
                </td>

                <td className="p-4 text-sm">
                  {client.company}
                </td>

                <td className="p-4 text-sm">
                  {client.members}
                </td>

                <td className="p-4 text-sm">
                  ₹{client.premium.toLocaleString()}
                </td>

                <td className="p-4 text-sm">
                  ₹{client.commission.toLocaleString()}
                </td>

                <td className="p-4 text-sm">
                  {client.renewalDate}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      client.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {client.status}
                  </span>

                </td>

                <td className="p-4">

                  <button
                    className="
                      flex
                      items-center
                      gap-2
                      text-blue-600
                      text-sm
                    "
                  >
                    <Eye size={15} />
                    View
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}