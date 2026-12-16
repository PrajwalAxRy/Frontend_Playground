import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function IPOCalendarPage() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-8" style={{ background: "var(--slate-50)" }}>
          <p
            className="text-[12px] font-bold uppercase tracking-[0.5px] mb-1"
            style={{ color: "var(--blue-600)", fontFamily: "var(--font-accent)" }}
          >
            IPO Intelligence
          </p>
          <h1 className="text-[32px] font-bold leading-[39px]" style={{ color: "var(--slate-900)" }}>
            IPO Calendar
          </h1>
          <p className="text-[14px] leading-[21px] mt-2" style={{ color: "var(--slate-500)" }}>
            Upcoming IPO schedule and timelines — coming soon.
          </p>
          <div className="mt-10 flex items-center justify-center h-[300px] rounded-[13px] border" style={{ borderColor: "var(--slate-200)", background: "var(--white)" }}>
            <p className="text-[16px] font-medium" style={{ color: "var(--slate-400)" }}>Calendar view coming soon</p>
          </div>
        </main>
      </div>
    </div>
  );
}
