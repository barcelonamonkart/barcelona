/* eslint-disable @next/next/no-img-element */

const LOGO = "/preloader-logo.webp";

/** Full-screen logo fill-up shown on the first page load. Styles: globals.css. */
export default function Preloader() {
  return (
    <div
      aria-hidden="true"
      className="preloader fixed inset-0 z-[10000] flex items-center justify-center bg-[#121212]"
    >
      <div className="relative w-[240px] sm:w-[320px] md:w-[380px]">
        {/* Faint logo that gets filled */}
        <img
          src={LOGO}
          alt=""
          width={720}
          height={380}
          fetchPriority="high"
          className="h-auto w-full opacity-15"
        />
        {/* Full-colour logo revealed from the bottom up */}
        <div className="absolute inset-x-0 -top-3 bottom-0 overflow-hidden">
          <div className="preloader-fill h-full overflow-hidden">
            <div className="preloader-counter h-full pt-3">
              <img
                src={LOGO}
                alt=""
                width={720}
                height={380}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
