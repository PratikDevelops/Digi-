import { FC, SVGProps } from 'react';
import * as LucideIcons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type IconName = {
  [Name in keyof typeof LucideIcons]: (typeof LucideIcons)[Name] extends LucideIcon
  ? Name
  : never;
}[keyof typeof LucideIcons];

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  title?: string;
  /** Override the default currentColor */
  color?: string;
}

const sizeMap: Record<'sm' | 'md' | 'lg', string> = {
  sm: '16',
  md: '20',
  lg: '24',
};

export const Icon: FC<IconProps> = ({
  name,
  size = 'md',
  className,
  title,
  color,
  ...props
}) => {
  const sizeValue = sizeMap[size];
  const IconComponent = LucideIcons[name];

  return (
    <IconComponent
      size={sizeValue}
      className={className}
      color={color}
      {...props}
    />
  );
};

Icon.displayName = 'Icon';