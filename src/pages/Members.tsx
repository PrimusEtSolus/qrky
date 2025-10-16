import { useState } from "react";
import { Search } from "lucide-react";
import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import MemberCard from "@/components/MemberCard";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const membersData = [
  {
    id: "1",
    name: "Alice Johnson",
    role: "Service Crew",
    initials: "AJ",
    status: "Present" as const,
    attendance: "95%",
    lastActivity: "Check-in: 8:30 AM, Check-out: -",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    role: "Kitchen Staff",
    initials: "SJ",
    status: "Absent" as const,
    attendance: "88%",
    lastActivity: "Last seen: Yesterday",
  },
  {
    id: "3",
    name: "Mike Chen",
    role: "Kitchen Staff",
    initials: "MC",
    status: "Present" as const,
    attendance: "92%",
    lastActivity: "Check-in: 9:00 AM, Check-out: -",
  },
];

const Members = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredMembers = membersData.filter((member) => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" || member.status.toLowerCase() === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />
      
      <div className="p-4 space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Members</h2>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white"
          />
        </div>

        {/* Filter Dropdown */}
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-48 bg-white">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="present">Present</SelectItem>
            <SelectItem value="absent">Absent</SelectItem>
          </SelectContent>
        </Select>

        {/* Members List */}
        <div className="space-y-4">
          {filteredMembers.map((member) => (
            <MemberCard key={member.id} {...member} />
          ))}
        </div>
      </div>

      <NavBar />
    </div>
  );
};

export default Members;
