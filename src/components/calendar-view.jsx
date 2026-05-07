import { Card, CardContent } from "@/components/ui/card";

const calendarItems = [
  { type: "Educational", label: "RWA Thread", color: "text-primary" },
  { type: "Market", label: "Gold Commentary", color: "text-warning" },
  { type: "Promo", label: "Fee Reduction", color: "text-success" },
  { type: "Educational", label: "TradFi Carousel", color: "text-primary" },
  { type: "Urgent", label: "Market React", color: "text-destructive" },
  { type: "Community", label: "Trading Comp", color: "text-warning" },
  { type: "Rest", label: "—", color: "text-muted-foreground" },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CalendarView() {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6">
        <h3 className="mb-4 text-sm font-semibold">Weekly Content Calendar</h3>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day) => (
            <div
              key={day}
              className="pb-2 text-center text-[11px] font-medium text-muted-foreground"
            >
              {day}
            </div>
          ))}
          {calendarItems.map((item, i) => (
            <div
              key={i}
              className="flex min-h-[70px] flex-col gap-1 rounded-lg border border-border bg-muted p-2.5"
            >
              <span
                className={`text-[9px] font-medium uppercase tracking-wide ${item.color}`}
              >
                {item.type}
              </span>
              <span className="text-[11px] text-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
