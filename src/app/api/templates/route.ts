import { NextResponse } from "next/server";
import { generateTemplateCatalog } from "@/lib/templates";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const q = searchParams.get("q")?.toLowerCase();
  let templates = generateTemplateCatalog();
  if (category) templates = templates.filter((template) => template.category.toLowerCase() === category.toLowerCase());
  if (q) templates = templates.filter((template) => `${template.name} ${template.tags.join(" ")}`.toLowerCase().includes(q));
  return NextResponse.json({ templates, total: templates.length });
}
