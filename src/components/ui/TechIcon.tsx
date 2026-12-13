import {
  Atom,
  Braces,
  Building2,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Github,
  Globe,
  Layers,
  LayoutTemplate,
  Palette,
  PenTool,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Table,
  Terminal,
} from "lucide-react";

const ICON_MAP = {
  "file-code": FileCode,
  palette: Palette,
  braces: Braces,
  "shield-check": ShieldCheck,
  atom: Atom,
  layers: Layers,
  server: Server,
  database: Database,
  table: Table,
  "shopping-bag": ShoppingBag,
  "pen-tool": PenTool,
  "git-branch": GitBranch,
  github: Github,
  terminal: Terminal,
  cloud: Cloud,
  sparkles: Sparkles,
  globe: Globe,
  "building-2": Building2,
  "layout-template": LayoutTemplate,
  cpu: Cpu,
  code: Code2,
} as const;

export function TechIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? Code2;
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}
