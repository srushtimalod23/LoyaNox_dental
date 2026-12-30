import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { apiRequest, getAdminToken, setAdminToken } from "../lib/api";

const APPOINTMENT_STATUS_OPTIONS = ["pending", "confirmed", "completed", "cancelled"];
const MESSAGE_STATUS_OPTIONS = ["new", "in_progress", "resolved"];

const STATUS_STYLES = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-teal-100 text-teal-800",
  completed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-rose-100 text-rose-800",
  new: "bg-amber-100 text-amber-800",
  in_progress: "bg-sky-100 text-sky-800",
  resolved: "bg-emerald-100 text-emerald-800",
};

function AdminPage() {
  const [authenticated, setAuthenticated] = useState(Boolean(getAdminToken()));
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState("appointments");
  const [stats, setStats] = useState({
    totalAppointments: 0,
    pendingAppointments: 0,
    totalMessages: 0,
    newMessages: 0,
    subscribers: 0,
  });
  const [appointments, setAppointments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUnauthorized = useCallback(() => {
    setAdminToken("");
    setAuthenticated(false);
    setLoginError("Your session has expired. Please sign in again.");
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [statsRes, apptRes, msgRes, subRes] = await Promise.all([
        apiRequest("/api/admin/stats", { auth: true }),
        apiRequest("/api/appointments", { auth: true }),
        apiRequest("/api/messages", { auth: true }),
        apiRequest("/api/newsletter", { auth: true }),
      ]);
      setStats(statsRes);
      setAppointments(apptRes.appointments || []);
      setMessages(msgRes.messages || []);
      setSubscribers(subRes.subscribers || []);
    } catch (err) {
      if (err.status === 401) {
        handleUnauthorized();
      } else {
        setError(err.message || "Failed to load dashboard data.");
      }
    } finally {
      setLoading(false);
    }
  }, [handleUnauthorized]);

  useEffect(() => {
    if (!authenticated) return undefined;
    let active = true;

    Promise.all([
      apiRequest("/api/admin/stats", { auth: true }),
      apiRequest("/api/appointments", { auth: true }),
      apiRequest("/api/messages", { auth: true }),
      apiRequest("/api/newsletter", { auth: true }),
    ])
      .then(([statsRes, apptRes, msgRes, subRes]) => {
        if (!active) return;
        setStats(statsRes);
        setAppointments(apptRes.appointments || []);
        setMessages(msgRes.messages || []);
        setSubscribers(subRes.subscribers || []);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        if (err.status === 401) {
          handleUnauthorized();
        } else {
          setError(err.message || "Failed to load dashboard data.");
        }
      });

    return () => {
      active = false;
    };
  }, [authenticated, handleUnauthorized]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password.trim()) {
      setLoginError("Please enter the admin password.");
      return;
    }

    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await apiRequest("/api/admin/login", {
        method: "POST",
        body: { password },
      });
      setAdminToken(res.token);
      setPassword("");
      setAuthenticated(true);
    } catch (err) {
      setLoginError(err.message || "Invalid password.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await apiRequest("/api/admin/logout", { method: "POST", auth: true });
    } catch {
      // Clear local session regardless
    }
    setAdminToken("");
    setAuthenticated(false);
  };

  const updateAppointmentStatus = async (id, status) => {
    try {
      await apiRequest(`/api/appointments/${id}`, {
        method: "PATCH",
        body: { status },
        auth: true,
      });
      await loadData();
    } catch (err) {
      if (err.status === 401) handleUnauthorized();
      else setError(err.message);
    }
  };

  const deleteAppointment = async (id) => {
    try {
      await apiRequest(`/api/appointments/${id}`, { method: "DELETE", auth: true });
      await loadData();
    } catch (err) {
      if (err.status === 401) handleUnauthorized();
      else setError(err.message);
    }
  };

  const updateMessageStatus = async (id, status) => {
    try {
      await apiRequest(`/api/messages/${id}`, {
        method: "PATCH",
        body: { status },
        auth: true,
      });
      await loadData();
    } catch (err) {
      if (err.status === 401) handleUnauthorized();
      else setError(err.message);
    }
  };

  const deleteMessage = async (id) => {
    try {
      await apiRequest(`/api/messages/${id}`, { method: "DELETE", auth: true });
      await loadData();
    } catch (err) {
      if (err.status === 401) handleUnauthorized();
      else setError(err.message);
    }
  };

  const deleteSubscriber = async (id) => {
    try {
      await apiRequest(`/api/newsletter/${id}`, { method: "DELETE", auth: true });
      await loadData();
    } catch (err) {
      if (err.status === 401) handleUnauthorized();
      else setError(err.message);
    }
  };

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-10 shadow-xl"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
            <Lock size={30} />
          </div>

          <h1 className="text-center text-3xl font-bold text-slate-900">
            Staff Portal
          </h1>
          <p className="mt-2 text-center text-sm leading-6 text-slate-600">
            Sign in to manage appointment requests, patient messages, and
            newsletter subscribers.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-xs font-bold uppercase tracking-[2px] text-slate-700"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (loginError) setLoginError("");
                }}
                placeholder="Enter staff password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 outline-none transition focus:border-teal-600"
                autoComplete="current-password"
              />
            </div>

            {loginError && (
              <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-700 py-4 font-semibold text-white transition hover:bg-teal-800 disabled:opacity-70"
            >
              {loggingIn ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </motion.div>
      </main>
    );
  }

  const filteredAppointments =
    statusFilter === "all"
      ? appointments
      : appointments.filter((item) => item.status === statusFilter);

  const filteredMessages =
    statusFilter === "all"
      ? messages
      : messages.filter((item) => item.status === statusFilter);

  return (
    <main className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[4px] text-rose-500">
              Lumina Dental Backend
            </p>
            <h1 className="mt-2 text-4xl font-bold text-slate-900">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={loadData}
              disabled={loading}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-teal-600 hover:text-teal-700 disabled:opacity-60"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-600"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between text-teal-700">
              <span className="text-sm font-semibold text-slate-600">Appointments</span>
              <CalendarDays size={20} />
            </div>
            <p className="mt-3 text-4xl font-bold text-slate-900">{stats.totalAppointments}</p>
            <p className="mt-1 text-xs font-medium text-amber-700">
              {stats.pendingAppointments} pending confirmation
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between text-rose-500">
              <span className="text-sm font-semibold text-slate-600">Messages</span>
              <MessageSquare size={20} />
            </div>
            <p className="mt-3 text-4xl font-bold text-slate-900">{stats.totalMessages}</p>
            <p className="mt-1 text-xs font-medium text-amber-700">
              {stats.newMessages} new inquiries
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between text-teal-700">
              <span className="text-sm font-semibold text-slate-600">Subscribers</span>
              <Mail size={20} />
            </div>
            <p className="mt-3 text-4xl font-bold text-slate-900">{stats.subscribers}</p>
            <p className="mt-1 text-xs font-medium text-slate-500">Newsletter list</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between text-emerald-600">
              <span className="text-sm font-semibold text-slate-600">System Status</span>
              <CheckCircle2 size={20} />
            </div>
            <p className="mt-3 text-2xl font-bold text-emerald-700">Connected</p>
            <p className="mt-2 text-xs font-medium text-slate-500">SQLite database active</p>
          </div>
        </div>

        {error && (
          <p className="mt-6 rounded-2xl bg-rose-50 px-5 py-4 text-sm font-medium text-rose-700">
            {error}
          </p>
        )}

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "appointments", label: `Appointments (${appointments.length})` },
              { id: "messages", label: `Messages (${messages.length})` },
              { id: "newsletter", label: `Newsletter (${subscribers.length})` },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setStatusFilter("all");
                }}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  tab === item.id
                    ? "bg-teal-700 text-white shadow"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-teal-600 hover:text-teal-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab !== "newsletter" && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-teal-600"
            >
              <option value="all">All Statuses</option>
              {(tab === "appointments" ? APPOINTMENT_STATUS_OPTIONS : MESSAGE_STATUS_OPTIONS).map(
                (status) => (
                  <option key={status} value={status}>
                    {status.replace("_", " ")}
                  </option>
                )
              )}
            </select>
          )}
        </div>

        {/* Content Panel */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {tab === "appointments" && (
            filteredAppointments.length === 0 ? (
              <p className="p-12 text-center text-slate-500">
                No appointments found.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredAppointments.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-bold text-slate-400">#{item.id}</span>
                        <h3 className="text-lg font-bold text-slate-900">{item.fullName}</h3>
                        <span
                          className={`rounded-full px-3 py-0.5 text-xs font-semibold capitalize ${
                            STATUS_STYLES[item.status] || "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">
                        <span className="font-semibold text-teal-700">{item.treatment}</span>
                        {" • "}Preferred date: <span className="font-medium">{item.date}</span>
                        {" • "}Phone: <span className="font-medium">{item.phone}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={item.status}
                        onChange={(e) => updateAppointmentStatus(item.id, e.target.value)}
                        aria-label={`Status for appointment ${item.id}`}
                        className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium capitalize text-slate-700 outline-none focus:border-teal-600"
                      >
                        {APPOINTMENT_STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        aria-label={`Delete appointment ${item.id}`}
                        onClick={() => deleteAppointment(item.id)}
                        className="cursor-pointer rounded-full p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {tab === "messages" && (
            filteredMessages.length === 0 ? (
              <p className="p-12 text-center text-slate-500">
                No contact messages found.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredMessages.map((item) => (
                  <div key={item.id} className="space-y-3 p-6">
                    <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-bold text-slate-400">#{item.id}</span>
                        <h3 className="text-lg font-bold text-slate-900">
                          {item.firstName} {item.lastName}
                        </h3>
                        <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-slate-600">
                          {item.subject}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-xs font-semibold capitalize ${
                            STATUS_STYLES[item.status] || "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {item.status.replace("_", " ")}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <select
                          value={item.status}
                          onChange={(e) => updateMessageStatus(item.id, e.target.value)}
                          aria-label={`Status for message ${item.id}`}
                          className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium capitalize text-slate-700 outline-none focus:border-teal-600"
                        >
                          {MESSAGE_STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status.replace("_", " ")}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          aria-label={`Delete message ${item.id}`}
                          onClick={() => deleteMessage(item.id)}
                          className="cursor-pointer rounded-full p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm font-medium text-teal-700">{item.email}</p>
                    <p className="leading-7 text-slate-600">{item.message}</p>
                  </div>
                ))}
              </div>
            )
          )}

          {tab === "newsletter" && (
            subscribers.length === 0 ? (
              <p className="p-12 text-center text-slate-500">
                No newsletter subscribers yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {subscribers.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between gap-4 px-6 py-4"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">{sub.email}</p>
                      <p className="text-xs text-slate-500">
                        Subscribed {sub.subscribedAt}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove subscriber ${sub.email}`}
                      onClick={() => deleteSubscriber(sub.id)}
                      className="cursor-pointer rounded-full p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </main>
  );
}

export default AdminPage;
