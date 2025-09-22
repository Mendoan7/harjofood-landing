import { Button } from "@/components/ui/button";
import React from "react";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="section-header bg-black sticky top-0 left-0 right-0 z-30 py-3">
      <div className="container">
        <div className="flex items-center justify-between">
          <Link href={"/"} className="text-secondary font-bold text-2xl">
            Harjo Food
          </Link>
          <div className="flex items-center gap-6">
            <Button variant="outline">ENG</Button>
            <Button>Contact Us</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
