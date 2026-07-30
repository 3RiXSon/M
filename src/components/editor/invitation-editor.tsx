"use client";

import { useMemo, useState } from "react";
import { Copy, Download, Eye, Grid2X2, History, Layers, MousePointer2, Redo2, Save, Sparkles, Trash2, Type, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { InvitationDesign, InvitationElement } from "@/lib/templates";
import { cn } from "@/lib/utils";

export function InvitationEditor({ initialDesign }: { initialDesign: InvitationDesign }) {
  const [design, setDesign] = useState(initialDesign);
  const [selected, setSelected] = useState(design.elements[1]?.id || design.elements[0]?.id);
  const [history, setHistory] = useState<InvitationDesign[]>([initialDesign]);
  const [cursor, setCursor] = useState(0);
  const selectedElement = useMemo(() => design.elements.find((element) => element.id === selected), [design.elements, selected]);

  function commit(next: InvitationDesign) {
    const chain = history.slice(0, cursor + 1).concat(next);
    setHistory(chain); setCursor(chain.length - 1); setDesign(next);
  }
  function updateElement(id: string, patch: Partial<InvitationElement>) {
    commit({ ...design, elements: design.elements.map((element) => element.id === id ? { ...element, ...patch, style: { ...element.style, ...(patch.style || {}) } } : element) });
  }
  function addText() {
    const id = `text-${Date.now()}`;
    commit({ ...design, elements: [...design.elements, { id, type: "text", label: "Text", x: 120, y: 120, width: 320, height: 64, content: "New text", style: { fontSize: 28, color: design.palette[0], textAlign: "center" } }] });
    setSelected(id);
  }
  function undo() { if (cursor > 0) { setCursor(cursor - 1); setDesign(history[cursor - 1]); } }
  function redo() { if (cursor < history.length - 1) { setCursor(cursor + 1); setDesign(history[cursor + 1]); } }

  return (
    <div className="grid gap-5 xl:grid-cols-[280px_1fr_340px]">
      <Card className="order-2 xl:order-1"><div className="mb-4 flex items-center gap-2"><Layers className="size-5 text-aurora" /><h2 className="font-semibold">Layers</h2></div><div className="space-y-2">{design.elements.map((element) => <button key={element.id} onClick={() => setSelected(element.id)} className={cn("flex w-full items-center justify-between rounded-2xl border p-3 text-left text-sm", selected === element.id ? "border-aurora bg-aurora/10" : "border-black/10 dark:border-white/10")}><span>{element.label}</span><Badge>{element.type}</Badge></button>)}</div><div className="mt-5 grid grid-cols-2 gap-2"><Button variant="secondary" onClick={addText}><Type className="size-4" /> Text</Button><Button variant="secondary" onClick={() => selected && updateElement(selected, { locked: !selectedElement?.locked })}><MousePointer2 className="size-4" /> Lock</Button></div></Card>
      <section className="order-1 xl:order-2"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div className="flex gap-2"><Button variant="secondary" onClick={undo} disabled={cursor === 0}><Undo2 className="size-4" /></Button><Button variant="secondary" onClick={redo} disabled={cursor >= history.length - 1}><Redo2 className="size-4" /></Button><Button variant="secondary"><Grid2X2 className="size-4" /> Snap 8px</Button><Button variant="secondary"><History className="size-4" /> Versions</Button></div><div className="flex gap-2"><Button variant="secondary"><Eye className="size-4" /> Preview</Button><Button><Save className="size-4" /> Save</Button></div></div>
        <div className="overflow-auto rounded-[2rem] border border-black/10 bg-neutral-200 p-8 dark:border-white/10 dark:bg-black/30"><div className="relative mx-auto h-[760px] w-[580px] overflow-hidden rounded-[2rem] shadow-card" style={{ background: design.background }}>{design.elements.map((element) => <EditableElement key={element.id} element={element} selected={selected === element.id} onSelect={() => setSelected(element.id)} onMove={(x, y) => updateElement(element.id, { x, y })} />)}</div></div>
      </section>
      <Card className="order-3"><div className="mb-4 flex items-center gap-2"><Sparkles className="size-5 text-aurora" /><h2 className="font-semibold">AI design assistant</h2></div><div className="space-y-3 text-sm text-ink/65 dark:text-white/65"><p>• Contrast passes AA for key palette pairs.</p><p>• Primary CTA is above fold and touch-friendly.</p><p>• RSVP button should remain visible after personalization.</p><p>• Reduced-motion visitors will receive fade-only transitions.</p></div>{selectedElement && <div className="mt-6 space-y-3"><h3 className="font-semibold">Inspector: {selectedElement.label}</h3><label className="text-sm font-semibold">Content<Input value={selectedElement.content || ""} onChange={(e) => updateElement(selectedElement.id, { content: e.target.value })} className="mt-2" /></label><label className="text-sm font-semibold">Font size<Input type="number" value={Number(selectedElement.style.fontSize || 16)} onChange={(e) => updateElement(selectedElement.id, { style: { fontSize: Number(e.target.value) } })} className="mt-2" /></label><label className="text-sm font-semibold">Color<Input value={String(selectedElement.style.color || "#111018")} onChange={(e) => updateElement(selectedElement.id, { style: { color: e.target.value } })} className="mt-2" /></label><div className="grid grid-cols-3 gap-2"><Button variant="secondary"><Copy className="size-4" /></Button><Button variant="secondary" onClick={() => commit({ ...design, elements: design.elements.filter((element) => element.id !== selectedElement.id) })}><Trash2 className="size-4" /></Button><Button variant="secondary"><Download className="size-4" /></Button></div></div>}</Card>
    </div>
  );
}

function EditableElement({ element, selected, onSelect, onMove }: { element: InvitationElement; selected: boolean; onSelect: () => void; onMove: (x: number, y: number) => void }) {
  const [drag, setDrag] = useState<{ dx: number; dy: number } | null>(null);
  const common = { left: element.x, top: element.y, width: element.width, height: element.height, transform: `rotate(${element.rotation || 0}deg)`, ...element.style } as React.CSSProperties;
  return <button aria-label={`Select ${element.label}`} onPointerDown={(event) => { onSelect(); if (!element.locked) setDrag({ dx: event.clientX - element.x, dy: event.clientY - element.y }); }} onPointerMove={(event) => { if (drag) onMove(Math.round((event.clientX - drag.dx) / 8) * 8, Math.round((event.clientY - drag.dy) / 8) * 8); }} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)} className={cn("absolute select-none overflow-hidden text-left", selected && "outline outline-2 outline-aurora outline-offset-2")} style={common}>{element.type === "shape" ? <span className="block size-full" /> : element.type === "button" ? <span className="grid size-full place-items-center">{element.content}</span> : element.type === "qr" ? <span className="grid size-full place-items-center rounded-2xl bg-white text-xs font-bold">QR</span> : <span className="whitespace-pre-line">{element.content}</span>}</button>;
}
