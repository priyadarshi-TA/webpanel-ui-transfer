import { Input } from "@/components/ui/input";
import {SearchIcon} from "lucide-react"

const SearchGlobal = () => {
  return (
    <div className="relative z-10 w-79 rounded-3xl overflow-hidden transition-shadow max-[1179px]:w-72 max-lg:w-full max-sm:hidden">
        <SearchIcon
          className="rotate-90 absolute top-3 left-3 text-0 text-secondary-foreground"
        />
      <Input
        type="text"
        placeholder="Search anything..."
        className="w-full h-12 pl-10.5 border rounded-3xl text-body-2 text-t-primary placeholder:text-t-secondary outline-none pr-2.5 bg-b-surface2 border-transparent max-lg:pr-12"
        hasWrapper
      />
    </div>
  )
}

export default SearchGlobal;