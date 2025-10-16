import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MemberCardProps {
  name: string;
  role: string;
  initials: string;
  status: "Present" | "Absent";
  attendance: string;
  lastActivity: string;
}

const MemberCard = ({ name, role, initials, status, attendance, lastActivity }: MemberCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold">{initials}</span>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-foreground">{name}</h3>
          <p className="text-sm text-muted-foreground mb-2">{role}</p>
          
          <div className="flex items-center gap-2 mb-1">
            <span className={cn(
              "px-2 py-0.5 rounded-full text-xs font-semibold",
              status === "Present" 
                ? "bg-success text-success-foreground" 
                : "bg-destructive text-destructive-foreground"
            )}>
              {status}
            </span>
            <span className="text-sm text-muted-foreground">{attendance}</span>
          </div>
          
          <p className="text-xs text-muted-foreground">{lastActivity}</p>
        </div>
        
        <ChevronRight className="w-6 h-6 text-muted-foreground flex-shrink-0" />
      </div>
    </div>
  );
};

export default MemberCard;
