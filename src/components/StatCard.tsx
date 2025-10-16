interface StatCardProps {
  value: string | number;
  label: string;
}

const StatCard = ({ value, label }: StatCardProps) => {
  return (
    <div className="flex flex-col items-center bg-white rounded-2xl p-4 shadow-sm">
      <div className="text-3xl font-bold text-primary mb-1">{value}</div>
      <div className="text-sm text-muted-foreground text-center">{label}</div>
    </div>
  );
};

export default StatCard;
