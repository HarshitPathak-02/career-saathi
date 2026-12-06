import { useState } from "react";
import {
  ArrowRight,
  Smartphone,
} from "lucide-react";

import {
  Link,
} from "react-router-dom";

import MobileAppDownloadModal from "../../../../../components/ui/MobileAppDownloadModal";

const NavbarActions = () => {
  const [appModalOpen, setAppModalOpen] = useState(false);

  return (

    <div className="flex items-center gap-8">

      {/* Landing Navigation */}

      <div
        className="
                    flex
                    items-center
                    gap-7
                "
      >

        <a
          href="#product"
          className="
                        text-sm
                        font-medium
                        text-slate-600
                        transition
                        hover:text-slate-950
                    "
        >
          Product
        </a>

        <a
          href="#how-it-works"
          className="
                        text-sm
                        font-medium
                        text-slate-600
                        transition
                        hover:text-slate-950
                    "
        >
          How It Works
        </a>

        <a
          href="#weekly-insights"
          className="
                        text-sm
                        font-medium
                        text-slate-600
                        transition
                        hover:text-slate-950
                    "
        >
          Weekly Insights
        </a>

        <a
          href="#readiness"
          className="
                        text-sm
                        font-medium
                        text-slate-600
                        transition
                        hover:text-slate-950
                    "
        >
          Mock Interviews
        </a>

      </div>

      {/* Separator */}

      <div
        className="
                    h-6
                    w-px
                    bg-slate-200
                "
      />

      {/* Authentication & Mobile App */}

      <div className="flex items-center gap-3">

        <button
          type="button"
          onClick={() => setAppModalOpen(true)}
          className="
                        inline-flex
                        items-center
                        gap-1.5
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-3.5
                        py-2
                        text-xs
                        font-semibold
                        text-slate-700
                        transition
                        hover:border-blue-300
                        hover:bg-blue-50
                        hover:text-blue-700
                    "
        >
          <Smartphone size={15} className="text-blue-600" />
          <span>Mobile App</span>
        </button>

        <Link
          to="/login"
          className="
                        rounded-lg
                        px-4
                        py-2.5
                        text-sm
                        font-semibold
                        text-slate-700
                        transition
                        hover:bg-slate-100
                        hover:text-slate-950
                    "
        >
          Log in
        </Link>

        <Link
          to="/register"
          className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-slate-950
                        px-5
                        py-2.5
                        text-sm
                        font-semibold
                        text-white
                        shadow-sm
                        transition
                        hover:bg-slate-800
                    "
        >

          Start Your Journey

          <ArrowRight
            size={16}
          />

        </Link>

      </div>

      <MobileAppDownloadModal
        open={appModalOpen}
        onClose={() => setAppModalOpen(false)}
      />

    </div>

  );

};

export default NavbarActions;