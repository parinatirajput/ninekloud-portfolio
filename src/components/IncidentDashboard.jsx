
import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  RefreshCw,
  Server,
  X
} from "lucide-react";

const API = "";

export default function IncidentDashboard() {
  const [incidents, setIncidents] = useState([]);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchIncidents() {
    try {
      setError("");

      const response = await fetch(`${API}/incidents`);

      if (!response.ok) {
        throw new Error("Unable to fetch incidents");
      }

      const data = await response.json();
      setIncidents(data.incidents || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchIncidents();

    const interval = setInterval(fetchIncidents, 30000);
    return () => clearInterval(interval);
  }, []);

  const critical = incidents.filter(
    (item) => item.severity === "critical"
  ).length;

  const warnings = incidents.filter(
    (item) => item.severity === "warning"
  ).length;

  const resolved = incidents.filter(
    (item) => item.status === "resolved"
  ).length;

  const stats = [
    {
      label: "Total Incidents",
      value: incidents.length,
      icon: Activity
    },
    {
      label: "Critical",
      value: critical,
      icon: AlertTriangle
    },
    {
      label: "Warnings",
      value: warnings,
      icon: Server
    },
    {
      label: "Resolved",
      value: resolved,
      icon: CheckCircle2
    }
  ];

  return (
    <section
      id="incidents"
      className="border-t border-white/[0.06] bg-[#080b14] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              05 / Observability
            </p>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              AI Incident Dashboard
            </h2>

            <p className="mt-3 text-slate-400">
              Monitor production incidents and AI-generated root cause analysis.
            </p>
          </div>

          <button
            onClick={fetchIncidents}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm text-cyan-300 hover:bg-white/5"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-[#101827] p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">
                    {stat.label}
                  </p>
                  <Icon className="text-cyan-400" size={22} />
                </div>

                <p className="mt-5 text-3xl font-bold text-white">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101827]">
          <div className="border-b border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white">
              Incident History
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Latest incidents retrieved from DynamoDB
            </p>
          </div>

          {loading ? (
            <p className="p-8 text-slate-400">
              Loading incidents...
            </p>
          ) : incidents.length === 0 ? (
            <p className="p-8 text-slate-400">
              No incidents found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 text-slate-400">
                  <tr>
                    <th className="p-5">Alert</th>
                    <th className="p-5">Severity</th>
                    <th className="p-5">Status</th>
                    <th className="p-5">Timestamp</th>
                    <th className="p-5">Details</th>
                  </tr>
                </thead>

                <tbody>
                  {incidents.map((incident) => (
                    <tr
                      key={incident.incident_id}
                      className="border-b border-white/[0.06] text-slate-300 hover:bg-white/[0.03]"
                    >
                      <td className="p-5 font-medium text-white">
                        {incident.alert_name}
                      </td>

                      <td className="p-5">
                        <span className={`rounded-full px-3 py-1 text-xs ${
                          incident.severity === "critical"
                            ? "bg-red-500/10 text-red-400"
                            : "bg-amber-500/10 text-amber-400"
                        }`}>
                          {incident.severity}
                        </span>
                      </td>

                      <td className="p-5">
                        {incident.status}
                      </td>

                      <td className="p-5 whitespace-nowrap text-slate-400">
                        {incident.timestamp
                          ? new Date(incident.timestamp).toLocaleString()
                          : "N/A"}
                      </td>

                      <td className="p-5">
                        <button
                          onClick={() => setSelectedIncident(incident)}
                          className="text-cyan-300 hover:text-cyan-200"
                        >
                          View analysis
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {selectedIncident && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4">
            <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101827]">

              <div className="sticky top-0 flex items-center justify-between border-b border-white/10 bg-[#101827] p-6">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Incident Analysis
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {selectedIncident.alert_name}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedIncident(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-white/10"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="space-y-7 p-6">

                <div>
                  <h4 className="mb-3 font-semibold text-cyan-300">
                    AI Root Cause Analysis
                  </h4>
                  <pre className="whitespace-pre-wrap rounded-xl bg-[#080b14] p-5 text-sm leading-7 text-slate-300">
                    {selectedIncident.ai_analysis || "No AI analysis available."}
                  </pre>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-cyan-300">
                    Prometheus Metrics
                  </h4>
                  <pre className="overflow-x-auto rounded-xl bg-[#080b14] p-5 text-xs leading-6 text-slate-300">
                    {JSON.stringify(selectedIncident.metrics, null, 2)}
                  </pre>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-cyan-300">
                    Kubernetes Diagnostics
                  </h4>
                  <pre className="overflow-x-auto rounded-xl bg-[#080b14] p-5 text-xs leading-6 text-slate-300">
                    {JSON.stringify(selectedIncident.kubernetes_diagnostics, null, 2)}
                  </pre>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

