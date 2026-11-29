import {
  BookOpen,
  Building2,
  Compass,
  GraduationCap,
  LineChart,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
}

const ICON_MAP: Record<string, typeof BookOpen> = {
  GraduationCap,
  Scale,
  LineChart,
  Building2,
  BookOpen,
  Users,
  Compass,
  ShieldCheck,
  Sparkles,
};

export function DynamicIcon({ name, className = 'h-5 w-5' }: DynamicIconProps) {
  const Icon = ICON_MAP[name] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}
