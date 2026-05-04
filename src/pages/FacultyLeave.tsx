import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { leaveRequests } from "@/lib/mockData";
import { toast } from "sonner";
import { FileText } from "lucide-react";

export default function FacultyLeave() {
  const [list, setList] = useState(leaveRequests);
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !reason.trim()) return toast.error("Fill all fields");
    setList((p) => [{ id: Date.now(), date, reason: reason.trim(), status: "pending" }, ...p]);
    setDate(""); setReason("");
    toast.success("Leave request submitted");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Leave requests</h1>
        <p className="text-muted-foreground mt-1">Apply for leave and track approval status</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={submit} className="glass-card p-6 space-y-4">
          <h2 className="font-semibold">New request</h2>
          <div>
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="reason">Reason</Label>
            <Textarea id="reason" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Briefly explain..." rows={4} />
          </div>
          <Button type="submit" className="w-full gradient-primary border-0 shadow-glow">Submit request</Button>
        </form>

        <div className="glass-card p-6">
          <h2 className="font-semibold mb-4">History</h2>
          <div className="space-y-3">
            {list.map((l) => (
              <div key={l.id} className="p-4 rounded-xl bg-muted/40 flex gap-3">
                <FileText className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium">{l.date}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase ${l.status === "approved" ? "bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]" : "bg-[hsl(var(--warning))]/15 text-[hsl(var(--warning))]"}`}>
                      {l.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{l.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
