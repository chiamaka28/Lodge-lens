'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from '@tanstack/react-router';

import { Button } from '../ui/button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="relative z-50 w-full border-b-2 border-gray-200 bg-white">
      {/* Navbar */}
      <nav className="relative z-50 mx-auto flex max-w-[1280px] items-center justify-between px-5 py-2 md:py-3">
        {/* Logo */}
        <h1 className="font-logo text-xl font-bold text-primary md:text-2xl">
          <a href="/" onClick={closeMenu}>
            LodgeLens
          </a>
        </h1>

        <ul className="hidden items-center gap-8 text-primary md:flex">
          <li>
            <a
              href="#how-it-works"
              className="transition-colors duration-200 hover:text-primary/70"
            >
              How it works
            </a>
          </li>

          <li>
            <a href="#areas" className="transition-colors duration-200 hover:text-primary/70">
              Areas We Cover
            </a>
          </li>

          <li>
            <a href="#explore" className="transition-colors duration-200 hover:text-primary/70">
              Explore
            </a>
          </li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="outline"
            className="border-primary text-primary transition-all duration-200 hover:bg-primary hover:text-white"
            asChild
          >
            <Link to="/login">Login</Link>
          </Button>

          <Button className="bg-primary text-white transition-all duration-200 hover:bg-primary/90">
            <Link to="/signup">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon-lg"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className="relative z-[60] text-primary hover:bg-primary/10 md:hidden"
        >
          <Menu
            className={`absolute transition-all duration-300 ${
              isOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
          />

          <X
            className={`transition-all duration-300 ${
              isOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
            }`}
          />
        </Button>
      </nav>

      {/* Dark Overlay */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      />

      {/* Mobile Menu */}
      <div
        className={`absolute left-0 top-full z-50 w-full border-t border-gray-200 bg-white shadow-xl transition-all duration-300 ease-out md:hidden ${
          isOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="px-5 py-5">
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href="#how-it-works"
                onClick={closeMenu}
                className="block rounded-lg px-3 py-3 font-medium text-primary transition-colors duration-200 hover:bg-primary/10"
              >
                How it works
              </a>
            </li>

            <li>
              <a
                href="#areas"
                onClick={closeMenu}
                className="block rounded-lg px-3 py-3 font-medium text-primary transition-colors duration-200 hover:bg-primary/10"
              >
                Areas We Cover
              </a>
            </li>

            <li>
              <a
                href="#explore"
                onClick={closeMenu}
                className="block rounded-lg px-3 py-3 font-medium text-primary transition-colors duration-200 hover:bg-primary/10"
              >
                Explore
              </a>
            </li>
          </ul>

          {/* Mobile Actions */}
          <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4">
            <Button
              asChild
              variant="outline"
              onClick={closeMenu}
              className="w-full border-primary text-primary transition-all duration-200 hover:bg-primary hover:text-white"
            >
              <Link to="/login">Login</Link>
            </Button>

            <Button
              asChild
              onClick={closeMenu}
              className="w-full bg-primary text-white transition-all duration-200 hover:bg-primary/90"
            >
              <Link to="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
