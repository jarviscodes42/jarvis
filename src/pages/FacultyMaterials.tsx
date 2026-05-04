import { useState } from "react";
import { Upload, FileText, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Material { id: number; name: string; size: string; subject: string; }

export default function FacultyMaterials() {
  const [items, setItems] = useState<Material[]>([
    { id: 1, name: "DS_Trees_Notes.pdf", size: "2.4 MB", subject: "Data Structures" },
    { id: 2, name: "OS_Scheduling.pdf", size: "1.8 MB", subject: "Operating Systems" },
  ]);

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const newItems = files.map((f, i) => ({
      id: Date.now() + i,
      name: f.name,
      size: `${(f.size / 1024 / 1024).toFixed(1)} MB`,
      subject: "Uncategorized",
    }));
    setItems((p) => [...newItems, ...p]);
    toast.success(`${files.length} file(s) uploaded`, { description: "AI tutor is being trained on new materials" });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Course materials</h1>
        <p className="text-muted-foreground mt-1">Upload resources to train the AI tutor for your students</p>
      </div>

      <label className="glass-card p-10 border-2 border-dashed border-primary/40 hover:border-primary transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-3 group">
        <div className="h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
          <Upload className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <p className="font-semibold">Drop files or click to upload</p>
          <p className="text-xs text-muted-foreground">PDF, DOCX, PPTX up to 20 MB each</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-primary font-medium mt-2">
          <Sparkles className="h-3 w-3" /> AI training enabled
        </div>
        <input type="file" multiple className="hidden" onChange={onUpload} />
      </label>

      <div className="glass-card p-6">
        <h2 className="font-semibold mb-4">Uploaded materials ({items.length})</h2>
        <div className="space-y-2">
          {items.map((m) => (
            <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{m.name}</p>
                <p className="text-xs text-muted-foreground">{m.subject} • {m.size}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setItems((p) => p.filter((x) => x.id !== m.id))}>
                <Trash2 className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
