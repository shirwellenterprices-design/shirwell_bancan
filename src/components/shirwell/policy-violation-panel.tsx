"use client";

import { useState } from "react";

export function PolicyViolationPanel() {
  const [expanded, setExpanded] = useState(true);

  return (
    <main className="min-h-screen bg-white text-[#42474f]">
      <section className="border-b border-[#d8d8d8]">
        <div className="flex h-[92px] items-center px-[61px] max-sm:px-5">
          <button
            type="button"
            className="flex w-full items-center text-left"
            aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
          >
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] border-[#e04a45]"
              aria-hidden="true"
            >
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#e04a45] text-[20px] font-bold leading-none text-white">
                <span className="mb-[2px]">!</span>
              </span>
            </span>

            <span className="ml-5 text-[28px] font-bold leading-tight tracking-[-0.35px] text-[#30343b] max-sm:ml-3 max-sm:text-xl">
              We found some policy violations
            </span>

            <svg
              className={`ml-auto h-8 w-8 shrink-0 text-[#5f6368] transition-transform ${
                expanded ? "rotate-180" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 15 7-7 7 7" />
            </svg>
          </button>
        </div>
      </section>

      {expanded ? (
        <section className="px-[61px] pb-12 max-sm:px-5">
          <div className="border-b border-[#dedede] py-[48px] max-sm:py-8">
            <p className="text-[24px] leading-[1.45] tracking-[0.1px] text-[#42474f] max-sm:text-[18px]">
              Make sure your site follows the{" "}
              <a
                href="https://support.google.com/adsense/answer/9335569"
                className="text-[#2874dc] underline decoration-[1.5px] underline-offset-2"
              >
                AdSense Program Policies
              </a>
              . After you&apos;ve fixed the issue, you can request a
              <br className="hidden sm:block" /> review of your site.
            </p>
          </div>

          <div className="pt-[46px] max-sm:pt-8">
            <h1 className="text-[27px] font-bold leading-tight text-[#30343b] max-sm:text-[22px]">
              Low value content
            </h1>

            <p className="mt-[28px] max-w-[1120px] text-[24px] leading-[1.45] tracking-[0.1px] text-[#42474f] max-sm:text-[18px]">
              Maintaining a healthy and trusted ad ecosystem requires our partners to meet clear
              quality and operational standards. To qualify for ad serving, a site must provide
              substantial unique value, establish a consistent presence on the web, and show a
              level of user interest that supports a commercial advertising partnership.
            </p>

            <p className="mt-[30px] text-[24px] leading-[1.45] text-[#42474f] max-sm:text-[18px]">
              Before re-submitting your site, ensure that it:
            </p>

            <ul className="mt-[30px] list-disc space-y-[10px] pl-[29px] text-[24px] leading-[1.35] text-[#42474f] marker:text-[13px] max-sm:text-[18px]">
              <li>Provides authentic, high-quality information, tools, or services.</li>
              <li>Exhibits ongoing curation and structural maintenance.</li>
              <li>Generates and sustains genuine user interest.</li>
            </ul>

            <p className="mt-[28px] text-[24px] leading-[1.45] text-[#42474f] max-sm:text-[18px]">
              For more information, review the following resources:
            </p>

            <ul className="mt-[15px] list-disc space-y-[9px] pl-[29px] text-[24px] leading-[1.35] marker:text-[13px] max-sm:text-[18px]">
              <li>
                <a
                  href="https://support.google.com/adsense/answer/10015918"
                  className="text-[#2874dc] underline decoration-[1.5px] underline-offset-2"
                >
                  Google AdSense content and user experience
                </a>
              </li>
              <li>
                <span>Google&apos;s spam policies for </span>
                <a
                  href="https://support.google.com/adsense/answer/10015918"
                  className="text-[#2874dc] underline decoration-[1.5px] underline-offset-2"
                >
                  thin content
                </a>
              </li>
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
