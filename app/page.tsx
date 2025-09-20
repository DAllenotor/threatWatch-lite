export default async function HomePage() {
    const sample= [
        { id: 1, title: "Suspicious login", severity: "Medium", source: "Web app", ts: "2025-09-19 12:00"},
        { id: 2, title: "Blocked port scan", severity: "Low", source: "WFirewall", ts: "2025-09-19 12:15"},
    ];
    return(
        <section className="space-y-6">
            <div className="rounded-x1 boarder bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-medium">Recent Alerts</h2>
                <table className="w-full text-sm">
                    <thead>
                    <tr className="test-left text-gray-600">
                        <th className="py-2">Title</th>
                        <th className="py-2">Severity</th>
                        <th className="py-2">Source</th>
                        <th className="py-2">Timestamp</th>
                    </tr>
                    </thead>
                <tbody>
                {sample.map(a =>(
                    <tr key={a.id} className="border-t">
                        <td className="py-2">{a.title}</td>
                        <td className="py-2">{a.severity}</td>
                        <td className="py-2">{a.source}</td>
                        <td className="py-2">{a.ts}</td>
                    </tr>
                ))}
                </tbody>
                </table>
            </div>
            <div className="rounded-x1 boarder bg-white p-6 shadow-sm">
                <h2 className="mb-2 text-lg font-medium">Nest steps</h2>
                <p className="text-gray-700">
                We will add a database, authentication, and a real API in the next milestone
            </p>
            </div>
        </section>
    );
}