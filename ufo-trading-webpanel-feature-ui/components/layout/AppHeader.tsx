import NavMenu from "@/components/shared/header/NavMenu";
import { ReactNode } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Notifications from "../shared/header/Notifications";
import SearchGlobal from "../shared/header/SearchGlobal";
import User from "../shared/header/Users";


type HeaderProps = {
  className?: string;
  title?: string;
  newPage?: boolean;
  hideSidebar?: boolean;
  onToggleSidebar?: () => void;
  backButton?: ReactNode;
  actionButtons?: ReactNode;
};

const AppHeader: React.FC<HeaderProps> = ({ title, newPage, backButton, actionButtons }) => {

  return (
    <header className="p-4 flex gap-2 sm:gap-3 flex-wrap items-center justify-between box-shadow-sm bg-transparent">
      <div className="flex items-center gap-2 sm:gap-3">
        <SidebarTrigger />
        {backButton && (
          <>
            {backButton}
          </>
        )}
        {title && (
          <h1 className="mr-auto mb-0 text-[2rem] font-medium max-lg:text-base">
            {title}
          </h1>
        )}
      </div>
      {newPage ? (
        actionButtons
      ) : (
        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          {/* <SearchGlobal /> */}
          {/* <NavMenu /> */}
          <Notifications />
          <User />
        </div>
      )}
    </header>
  )
}
export default AppHeader;