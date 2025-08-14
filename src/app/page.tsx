import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">MeowCourse</h1>
        <p className="text-sm text-neutral-500">Trang chủ demo sử dụng shadcn/ui</p>
      </div>
      <div className="flex items-center gap-4">
        <Button>Primary</Button>
        <Button variant="outline">Secondary</Button>
      </div>
    </section>
  );
}
