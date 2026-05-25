"use client"
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { XIcon } from "lucide-react";
import Link from "next/link";

const NavMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <DropdownMenu onOpenChange={setIsOpen}>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-30 bg-t-purple-02/90 transition-all duration-300"></div>
          <Button variant="secondary" className="inline-flex items-center justify-center ring-offset-background focus:ring-ring bg-b-surface2 pointer-events-auto text-t-secondary fixed top-4 right-6 hover:text-t-primary rounded-full size-12 z-51 focus:ring-2 focus:ring-offset-2 focus:outline-hidden">
            <XIcon className="size-6" />
            <span className="sr-only">Close</span>  
          </Button>
        </>
      )}
      <DropdownMenuTrigger asChild>
        <Button className="px-5 sm:px-7 max-sm:h-10">
          Create
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-67.5" align="end" forceMount>
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/workouts/add">
              <i className="w-6 icon-dumbbell text-base" />
              Workout
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/programs/add">
              <i className="w-6 icon-program text-base" />
              Programme
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/shorts/add">
              <i className="w-6 icon-shorts text-xl" />
              Short
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/posts/add">
              <i className="w-6 icon-post text-lg" />
              Post
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/coaching/add">
              <i className="w-6 icon-coach text-xl" />
              Coaching
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/events/add">
              <i className="w-6 icon-event text-xl" />
              Event
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NavMenu;