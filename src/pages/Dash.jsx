import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const navigate = useNavigate();

    // Sample Data - In a real app, fetch these from your API
    const chitData = [
        { name: "Gold Scheme A", start: "Started Jan 2026", progress: "8/24 Months", percent: 33, barColor: "bg-amber-500", nextDue: "June 05, 2026", dueNote: "Due in 7 days", dueColor: "text-amber-600", urgent: true },
        { name: "Silver Plus", start: "Started Mar 2026", progress: "3/12 Months", percent: 25, barColor: "bg-gray-400", nextDue: "June 15, 2026", dueNote: "Paid", dueColor: "text-green-600", urgent: false },
    ];

    const recentActivity = [
        { icon: "💰", title: "Payment Received", sub: "Gold Scheme A - $500.00", time: "2 hours ago" },
        { icon: "📝", title: "New Enrollment", sub: "Silver Plus", time: "1 day ago" },
    ];

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <main className="max-w-6xl mx-auto">
                {/* Header Section */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
                    <p className="text-sm text-gray-500">Overview of your chit fund investments.</p>
                </div>

                {/* Bottom Section: Table + Side Panels */}
                <div className="grid grid-cols-3 gap-6">
                    {/* Active Chits Table (2/3 width) */}
                    <div className="col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                            <h2 className="text-sm font-semibold text-gray-800">Your Active Chits</h2>
                            <button className="text-xs text-blue-500 hover:text-blue-700 font-medium">View All</button>
                        </div>
                        <table className="w-full">
                            <thead>
                                <tr className="text-[11px] text-gray-400 uppercase tracking-wide">
                                    <th className="text-left px-5 py-3 font-medium">Chit Group</th>
                                    <th className="text-left px-3 py-3 font-medium">Progress</th>
                                    <th className="text-left px-3 py-3 font-medium">Next Due</th>
                                    <th className="text-left px-3 py-3 font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {chitData.map((chit, i) => (
                                    <tr key={i} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                                        <td className="px-5 py-3.5">
                                            <div className="text-sm font-semibold text-gray-800">{chit.name}</div>
                                            <div className="text-[11px] text-gray-400 mt-0.5">{chit.start}</div>
                                        </td>
                                        <td className="px-3 py-3.5">
                                            <div className="text-xs text-gray-500 mb-1.5">{chit.progress} <span className="text-gray-400">{chit.percent}%</span></div>
                                            <div className="w-28 bg-gray-100 rounded-full h-1.5">
                                                <div className={`${chit.barColor} h-1.5 rounded-full`} style={{ width: `${chit.percent}%` }} />
                                            </div>
                                        </td>
                                        <td className="px-3 py-3.5">
                                            <div className="text-sm font-semibold text-gray-800">{chit.nextDue}</div>
                                            <div className={`text-[11px] mt-0.5 ${chit.dueColor}`}>{chit.dueNote}</div>
                                        </td>
                                        <td className="px-3 py-3.5">
                                            <button
                                                onClick={() => chit.urgent ? navigate("/payment") : null}
                                                className={`${chit.urgent ? "bg-blue-600 text-white" : "border border-gray-200 text-gray-600"} text-xs font-medium px-3 py-1.5 rounded-lg transition-colors`}
                                            >
                                                {chit.urgent ? "Pay Now" : "Details"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Right Panel (1/3 width) */}
                    <div className="flex flex-col gap-4">
                        <div className="bg-blue-600 rounded-xl p-4 text-white shadow-md">
                            <div className="text-xs text-blue-200 mb-1">Upcoming Payment</div>
                            <div className="text-lg font-semibold mb-2">Gold Scheme A</div>
                            <div className="text-3xl font-bold mb-4">$500.00</div>
                            <button className="w-full bg-white text-blue-600 text-sm font-semibold py-2 rounded-lg hover:bg-blue-50" onClick={() => navigate("/payment")}>
                                Make Payment Now
                            </button>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex-1">
                            <h3 className="text-sm font-semibold text-gray-800 mb-3">Recent Activity</h3>
                            {recentActivity.map((act, i) => (
                                <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3 mb-2">
                                    <div className="text-lg">{act.icon}</div>
                                    <div>
                                        <div className="text-xs font-semibold text-gray-800">{act.title}</div>
                                        <div className="text-[10px] text-gray-500">{act.sub}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}