import { CheckCircle } from "lucide-react";

interface ActivityCardProps {
  name: string;
  memberId: string;
  time: string;
  action: "Check In" | "Check Out";
}

const ActivityCard = ({ name, memberId, time, action }: ActivityCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
        <div>
          <h3 className="font-medium text-foreground">{name}</h3>
          <p className="text-sm text-muted-foreground">{memberId}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium text-foreground">{time}</p>
        <p className="text-sm text-muted-foreground">{action}</p>
      </div>
    </div>
  );
};

export default ActivityCard;
