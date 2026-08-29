import { Button } from '../ui/button';

export default function Navbar() {
  return (
    <header className="w-full border-b-2 border-gray-200 bg-white">
      <nav className="flex items-center justify-between py-4 max-w-[1280px] mx-auto px-5">
        <h1 className="font-logo text-3xl font-bold text-primary">
          <a href="#">LodgeLens</a>
        </h1>
        <ul className="flex items-center gap-3 text-primary">
          {/* <span className="relative inline-block">
                <span className="relative z-10">out there.</span>
                <svg
                  width="120"
                  className="absolute left-0 -bottom-1 w-full h-3"
                  height="20"
                  viewBox="0 0 120 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2,10 Q17,-2 32,10 T62,10 T92,10 T118,10"
                    fill="none"
                    stroke="#f5c518"
                    stroke-width="4"
                    stroke-linecap="round"
                  />
                </svg>
                <svg
                  className="absolute left-0 -bottom-1 w-full h-3"
                  viewBox="0 0 200 20"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,10 Q5,2 10,10 T20,10 T30,10 T40,10 T50,10 T60,10 T70,10 T80,10 T90,10 T100,10 T110,10 T120,10 T130,10 T140,10 T150,10 T160,10 T170,10 T180,10 T190,10 T200,10"
                    fill="none"
                    stroke="#facc15"
                    stroke-width="4"
                    stroke-linecap="round"
                  />
                </svg>
              </span> */}
          <li>
            <a href="#how-it-works">How it works</a>
          </li>
          <li>
            <a href="#areas">Areas We Cover</a>
          </li>
          <li>
            <a href="#explore">Explore</a>
          </li>
        </ul>
        <div className="flex items-center gap-4">
          <Button className="border-primary text-primary" variant="outline">
            Login
          </Button>
          <Button className="text-white" variant="default">
            Get Started
          </Button>
        </div>
      </nav>
    </header>
  );
}
