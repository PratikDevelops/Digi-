
'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { MobileMenuProvider } from '@/context/MobileMenuContext';
import { mobileMenuData } from '@/data/navbar-data';
import { useNavbarScroll } from '@/hooks/useScrollHeader';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import MobileMenu from '../mobile-menu/MobileMenu';
import MobileMenuButton from '../mobile-menu/MobileMenuButton';
import ResourcesMenu from './ResourcesMenu';

const Navbar = () => {
  const [menuDropdownId, setMenuDropdownId] = useState<string | null>(null);

  const { isScrolled } = useNavbarScroll(150);

  const handleMenuHover = (dropdownId?: string | null) => {
    setMenuDropdownId(dropdownId || null);
  };

  return (
    <MobileMenuProvider>
      <header
        onMouseLeave={() => handleMenuHover(null)}
        className={cn(
          'lp:!max-w-[1290px] fixed top-5 left-1/2 z-50 mx-auto w-full max-w-[350px] -translate-x-1/2 transition-all duration-500 min-[425px]:max-w-[375px] min-[500px]:max-w-[450px] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px]',
          isScrolled && 'top-2',
        )}
      >
        <RevealAnimation direction="up" offset={100} delay={0.1} instant>
          <div
            className={cn(
              'border-stroke-2 bg-background-1 mx-auto flex items-center justify-between rounded-full border px-2.5 py-2.5 xl:py-0',
            )}
          >
            {/* Digi InFusion Logo */}
            <div className="flex shrink-0 items-center justify-center">
              <Link href="/" className="inline-flex shrink-0 items-center">
                <span className="sr-only">Digi InFusion homepage</span>
                <Image
                  src="/images/digi-infusion-logo.png"
                  alt="Digi InFusion"
                  width={1234}
                  height={458}
                  priority
                  className="block h-10 w-auto max-w-[130px] object-contain"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden items-center xl:flex">
              <ul className="flex items-center">
                <li className="py-2.5">
                  <Link
                    href="/"
                    className="hover:border-stroke-2 text-tagline-1 text-secondary flex rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                  >
                    Home
                  </Link>
                </li>

                <li className="py-2.5">
                  <Link
                    href="/about"
                    className="hover:border-stroke-2 text-tagline-1 text-secondary flex rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                  >
                    About
                  </Link>
                </li>

                <li
                  className="group/item relative cursor-pointer py-2.5"
                  data-menu="resources-mega-menu"
                  onMouseEnter={() =>
                    handleMenuHover('resources-mega-menu')
                  }
                >
                  <button
                    type="button"
                    className="hover:border-stroke-2 text-tagline-1 text-secondary flex cursor-pointer items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                  >
                    <span>Services</span>

                    <span className="block origin-center translate-y-px transition-all duration-300 group-hover/item:rotate-180">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m19.5 8.25-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </span>
                  </button>

                  <ResourcesMenu
                    menuDropdownId={menuDropdownId}
                    setMenuDropdownId={setMenuDropdownId}
                  />
                </li>

                <li className="py-2.5">
                  <Link
                    href="/projects"
                    className="hover:border-stroke-2 text-tagline-1 text-secondary flex rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                  >
                    Projects
                  </Link>
                </li>

                <li className="py-2.5">
                  <Link
                    href="/contact-us"
                    className="hover:border-stroke-2 text-tagline-1 text-secondary flex rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden items-center justify-center xl:flex">
              <Link href="/contact-us" className="btn btn-md btn-primary">
                <span>Start a Project</span>
              </Link>
            </div>

            {/* Mobile Menu */}
            <MobileMenuButton />
          </div>
        </RevealAnimation>
      </header>

      <MobileMenu menuData={mobileMenuData} />
    </MobileMenuProvider>
  );
};

Navbar.displayName = 'Navbar';

export default Navbar;
