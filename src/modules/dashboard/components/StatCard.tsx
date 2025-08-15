import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type Stat } from "@/modules/dashboard/types";

export function StatCard({ label, value, delta, icon }: Stat) {
  const isUp = (delta?.value ?? 0) >= 0;
  const deltaText = delta ? `${isUp ? "+" : ""}${delta.value}%` : undefined;
  return (
    <Card className="group">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value.toLocaleString("vi-VN")}</div>
        {deltaText && (
          <p className={`text-xs ${isUp ? "text-emerald-600" : "text-rose-600"}`}>
            {isUp ? "Tăng" : "Giảm"} {deltaText} {delta?.label ?? "so với tháng trước"}
          </p>
        )}
      </CardContent>
    </Card>
  );
}