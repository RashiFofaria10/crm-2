import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import Dashboard from "./pages/Dashboard";

import Leads from "./pages/Leads";
import AddLead from "./pages/AddLead";

import AllClients from "./pages/AllClients";
import AddClient from "./pages/AddClient";

import HealthClients from "./pages/HealthClients";
import CarClients from "./pages/CarClients";
import MutualFundClients from "./pages/MutualFundClients";

import ClientDetails from "./pages/ClientDetails";
import ConvertLead from "./pages/ConvertLead";

import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-slate-50 min-h-screen">

        <Sidebar />

        <div className="ml-72">

          <Header />

          <main className="pt-16 min-h-screen">

            <Routes>

              {/* Dashboard */}

              <Route
                path="/"
                element={<Dashboard />}
              />

              {/* Leads */}

              <Route
                path="/leads"
                element={<Leads />}
              />

              <Route
                path="/add-lead"
                element={<AddLead />}
              />

              <Route
                path="/convert-lead/:id"
                element={<ConvertLead />}
              />

              {/* Clients */}

              <Route
                path="/all-clients"
                element={<AllClients />}
              />

              <Route
                path="/add-client"
                element={<AddClient />}
              />

              <Route
                path="/health-clients"
                element={<HealthClients />}
              />

              <Route
                path="/car-clients"
                element={<CarClients />}
              />

              <Route
                path="/mutualfund-clients"
                element={<MutualFundClients />}
              />

              <Route
                path="/client/:id"
                element={<ClientDetails />}
              />

              {/* Tasks */}

              <Route
                path="/tasks"
                element={<Tasks />}
              />

              {/* Analytics */}

              <Route
                path="/analytics"
                element={<Analytics />}
              />

              {/* Notifications */}

              <Route
                path="/notifications"
                element={<Notifications />}
              />

              {/* Settings */}

              <Route
                path="/settings"
                element={<Settings />}
              />

            </Routes>

          </main>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;