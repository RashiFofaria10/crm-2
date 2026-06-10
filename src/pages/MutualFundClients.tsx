import {
  Search,
  Download,
  Eye,
  TrendingUp,
} from "lucide-react";

import { clients } from "../data/clients";

export default function MutualFundClients() {
  const mfClients = clients.filter((client) =>
    client.services.includes("MutualFund")
  );

  return (
    <div className="p-8 bg-slate-50 min-h-screen">

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            Mutual Fund Clients
          </h1>

          <p className="text-slate-500 text-sm mt-1">
            Investment portfolio and SIP management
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
            + Add Investment
          </button>

        </div>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            MF Clients
          </p>

          <h2 className="text-2xl font-bold mt-2">
            {mfClients.length}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Total AUM
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹1.8 Cr
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            SIP Book
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹2.4 L
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Monthly Revenue
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹38K
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Active SIPs
          </p>

          <h2 className="text-2xl font-bold mt-2">
            42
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
            placeholder="Search investor..."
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
                AUM
              </th>

              <th className="p-4 text-left text-xs">
                SIP
              </th>

              <th className="p-4 text-left text-xs">
                Lumpsum
              </th>

              <th className="p-4 text-left text-xs">
                Risk Profile
              </th>

              <th className="p-4 text-left text-xs">
                AMC
              </th>

              <th className="p-4 text-left text-xs">
                Revenue
              </th>

              <th className="p-4 text-left text-xs">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {mfClients.map((client) => (

              <tr
                key={client.id}
                className="border-t border-slate-100"
              >

                <td className="p-4">

                  <div className="font-medium text-sm">
                    {client.name}
                  </div>

                  <div className="text-xs text-slate-500">
                    {client.phone}
                  </div>

                </td>

                <td className="p-4 text-sm">
                  ₹4,50,000
                </td>

                <td className="p-4 text-sm">
                  ₹5,000
                </td>

                <td className="p-4 text-sm">
                  ₹1,00,000
                </td>

                <td className="p-4">

                  <span
                    className="
                      px-3
                      py-1
                      rounded-full
                      bg-yellow-100
                      text-yellow-700
                      text-xs
                    "
                  >
                    Moderate
                  </span>

                </td>

                <td className="p-4 text-sm">
                  HDFC MF
                </td>

                <td className="p-4">

                  <div className="flex items-center gap-1 text-green-600 text-sm">

                    <TrendingUp size={14} />

                    ₹1,250

                  </div>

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