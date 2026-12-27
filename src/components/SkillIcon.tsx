import { Code2, Palette, Server, Zap, Layers, Terminal } from 'lucide-react';
import type { SkillIconKey } from '../types/portfolio';

interface SkillIconProps {
  icon: SkillIconKey;
  className?: string;
  style?: React.CSSProperties;
}

export function SkillIcon({ icon, className = 'w-5 h-5', style }: SkillIconProps) {
  switch (icon) {
    case 'design_services':
      return <Palette className={className} style={style} aria-hidden="true" />;
    case 'dns':
      return <Server className={className} style={style} aria-hidden="true" />;
    case 'bolt':
      return <Zap className={className} style={style} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} style={style} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={className} style={style} aria-hidden="true" />;
    case 'code':
    default:
      return <Code2 className={className} style={style} aria-hidden="true" />;
  }
}
