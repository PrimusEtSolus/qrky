import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import StatCard from "@/components/StatCard";
import ActivityCard from "@/components/ActivityCard";

const recentActivity = [
  { id: "1", name: "John Doe", memberId: "M001", time: "5:00 PM", action: "Check Out" as const },
  { id: "2", name: "Jane Smith", memberId: "M002", time: "09:15 AM", action: "Check In" as const },
  { id: "3", name: "Alice Johnson", memberId: "M004", time: "08:45 AM", action: "Check In" as const },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />
      
      <div className="p-4 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard value="25" label="Total Members" />
          <StatCard value="5" label="Today's Attendance" />
        </div>

        {/* Work Hours */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="grid grid-cols-2 divide-x divide-border">
            <div className="text-center px-2">
              <div className="text-lg font-bold text-primary">9:00 A.M</div>
              <div className="text-sm text-muted-foreground">Work Start</div>
            </div>
            <div className="text-center px-2">
              <div className="text-lg font-bold text-primary">5:00 P.M</div>
              <div className="text-sm text-muted-foreground">Work End</div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-foreground">Recent Activity</h2>
          {recentActivity.map((activity) => (
            <ActivityCard key={activity.id} {...activity} />
          ))}
        </div>
      </div>

      <NavBar />
    </div>
  );
};

export default Index;
