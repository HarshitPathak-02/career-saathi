import {
  ArrowUpRight,
} from "lucide-react";

import {
  Link,
} from "react-router-dom";

import logo from "../../../../../assets/logo.png";
import { MOBILE_APP_RELEASE_URL } from "../../../../../shared/constants/appLinks";

const Footer = () => {

  const currentYear =
    new Date().getFullYear();

  return (

    <footer
      className="
                border-t
                border-slate-200
                bg-slate-950
                text-white
            "
    >

      <div
        className="
                    mx-auto
                    max-w-7xl
                    px-6
                    pb-8
                    pt-16
                    lg:pt-20
                "
      >

        {/* Main Footer */}

        <div
          className="
                        grid
                        gap-12
                        md:grid-cols-2
                        lg:grid-cols-12
                        lg:gap-8
                    "
        >

          {/* Brand */}

          <div
            className="
                            lg:col-span-5
                            lg:pr-16
                        "
          >

            <Link
              to="/"
              className="
                                inline-flex
                                items-center
                                rounded-2xl
                                bg-white
                                px-4
                                py-2
                                shadow-sm
                                transition
                                hover:opacity-95
                            "
            >
              <img
                src={logo}
                alt="CareerSaathi Logo"
                className="h-14 w-auto object-contain"
              />
            </Link>


            <p
              className="
                                mt-6
                                max-w-md
                                text-base
                                leading-7
                                text-slate-400
                            "
            >

              A personalized career &amp; exam companion that turns
              your goal into a structured journey — with adaptive
              AI discovery, roadmaps, weekly missions, practice labs,
              AI mock interviews, and readiness certification.

            </p>


            <Link
              to="/register"
              className="
                                group
                                mt-7
                                inline-flex
                                items-center
                                gap-2
                                text-sm
                                font-semibold
                                text-blue-400
                                transition
                                hover:text-blue-300
                            "
            >

              Start your career journey

              <ArrowUpRight
                size={16}
                className="
                                    transition-transform
                                    group-hover:-translate-y-0.5
                                    group-hover:translate-x-0.5
                                "
              />

            </Link>

          </div>


          {/* Explore */}

          <div
            className="
                            lg:col-span-2
                        "
          >

            <h3
              className="
                                text-sm
                                font-semibold
                                text-white
                            "
            >

              Explore

            </h3>

            <div
              className="
                                mt-5
                                flex
                                flex-col
                                gap-3
                            "
            >

              <a
                href="#how-it-works"
                className="
                                    text-sm
                                    text-slate-400
                                    transition
                                    hover:text-white
                                "
              >

                How It Works

              </a>

              <a
                href="#product"
                className="
                                    text-sm
                                    text-slate-400
                                    transition
                                    hover:text-white
                                "
              >

                Why CareerSaathi

              </a>

              <a
                href="#weekly-insights"
                className="
                                    text-sm
                                    text-slate-400
                                    transition
                                    hover:text-white
                                "
              >

                Weekly Insights

              </a>

              <a
                href="#readiness"
                className="
                                    text-sm
                                    text-slate-400
                                    transition
                                    hover:text-white
                                "
              >

                Mock Interviews

              </a>

            </div>

          </div>


          {/* Account */}

          <div
            className="
                            lg:col-span-2
                        "
          >

            <h3
              className="
                                text-sm
                                font-semibold
                                text-white
                            "
            >

              Account

            </h3>

            <div
              className="
                                mt-5
                                flex
                                flex-col
                                gap-3
                            "
            >

              <Link
                to="/login"
                className="
                                    text-sm
                                    text-slate-400
                                    transition
                                    hover:text-white
                                "
              >

                Sign In

              </Link>

              <Link
                to="/register"
                className="
                                    text-sm
                                    text-slate-400
                                    transition
                                    hover:text-white
                                "
              >

                Create Account

              </Link>

              <a
                href={MOBILE_APP_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="
                                    text-sm
                                    text-blue-400
                                    transition
                                    hover:text-blue-300
                                "
              >

                Download Mobile App

              </a>

            </div>

          </div>


          {/* Legal */}

          <div
            className="
                            lg:col-span-3
                        "
          >

            <h3
              className="
                                text-sm
                                font-semibold
                                text-white
                            "
            >

              Company

            </h3>

            <div
              className="
                                mt-5
                                flex
                                flex-col
                                gap-3
                            "
            >

              <Link
                to="/privacy"
                className="
                                    text-sm
                                    text-slate-400
                                    transition
                                    hover:text-white
                                "
              >

                Privacy Policy

              </Link>

              <Link
                to="/terms"
                className="
                                    text-sm
                                    text-slate-400
                                    transition
                                    hover:text-white
                                "
              >

                Terms of Service

              </Link>

              <Link
                to="/contact"
                className="
                                    text-sm
                                    text-slate-400
                                    transition
                                    hover:text-white
                                "
              >

                Contact

              </Link>

            </div>

          </div>

        </div>


        {/* Bottom */}

        <div
          className="
                        mt-16
                        flex
                        flex-col
                        gap-4
                        border-t
                        border-slate-800
                        pt-8
                        text-sm
                        text-slate-500
                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                    "
        >

          <p>

            © {currentYear} CareerSaathi.
            All rights reserved.

          </p>

          <p>

            Built to make career progress
            structured, measurable, and personal.

          </p>

        </div>

      </div>

    </footer>

  );

};

export default Footer;