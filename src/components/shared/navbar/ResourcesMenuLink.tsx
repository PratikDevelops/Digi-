'use client';
import Link from 'next/link';
import HoverBgTransform from '../hover-bg-transform';

type ResourcesMenuLinkProps = {
  title: string;
  description?: string;
  href: string;
  onClose?: () => void;
};

const ResourcesMenuLink = ({
  title,
  description,
  href,
  onClose,
}: ResourcesMenuLinkProps) => {
  return (
    <li>
      <Link href={href} onClick={onClose} className="group relative block p-3">
        <HoverBgTransform className="group-hover:opacity-100" />
        <div className="relative z-10">
          <p className="text-tagline-1 text-secondary  font-normal">{title}</p>
          {description && (
            <p className="text-tagline-2 text-muted-foreground font-normal">{description}</p>
          )}
        </div>
      </Link>
    </li>
  );
};

ResourcesMenuLink.displayName = 'ResourcesMenuLink';
export default ResourcesMenuLink;
