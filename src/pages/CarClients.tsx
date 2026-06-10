import {
  Search,
  Download,
  Eye,
  Trash2,
} from "lucide-react";

import { clients } from "../data/clients";

export default function CarClients() {
  const carClients = clients.filter((client) =>
    client.services.includes("Car")
  );

  return (
    <div className="p-8 bg-slate-50 min-h-screen">

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            Car Insurance
          </h1>

          <p className="text-slate-500 text-sm mt-1">
            Manage vehicle insurance policies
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
            {carClients.length}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Active Vehicles
          </p>

          <h2 className="text-2xl font-bold mt-2">
            {carClients.length}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Premium Collection
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹4.8L
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-slate-500 text-sm">
            Commission Earned
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹72K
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
            placeholder="Search vehicle owner..."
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
                Vehicle No
              </th>

              <th className="p-4 text-left text-xs">
                Vehicle Type
              </th>

              <th className="p-4 text-left text-xs">
                Premium
              </th>

              <th className="p-4 text-left text-xs">
                Commission
              </th>

              <th className="p-4 text-left text-xs">
                Renewal Date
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

            {carClients.map((client) => (

              <tr
                key={client.id}
                className="border-t border-slate-100"
              >

                <td className="p-4 text-sm font-medium">
                  {client.name}
                </td>

                <td className="p-4 text-sm">
                  GJ10AB{1000 + client.id}
                </td>

                <td className="p-4 text-sm">
                  Car
                </td>

                <td className="p-4 text-sm">
                  ₹14,500
                </td>

                <td className="p-4 text-sm">
                  ₹1,850
                </td>

                <td className="p-4 text-sm">
                  10-Nov-2026
                </td>

                <td className="p-4">

                  <span
                    className="
                      px-3
                      py-1
                      rounded-full
                      bg-green-100
                      text-green-700
                      text-xs
                    "
                  >
                    Active
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex gap-3">

                    <button className="text-blue-600">
                      <Eye size={16} />
                    </button>

                    <button className="text-red-500">
                      <Trash2 size={16} />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}