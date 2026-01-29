
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Stat } from "@/modules/dashboard/types";

export function StatCard({ label, value, icon }: Stat) {
  return (
    <Card className="group border-0 shadow-lg rounded-2xl bg-white hover:shadow-xl transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-semibold text-gray-700">{label}</CardTitle>
        <div style={{ color: "#2D9CDB" }}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-gray-900">{value.toLocaleString("vi-VN")}</div>
      </CardContent>
    </Card>
  );

}