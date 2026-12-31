import {
  ClapperboardAccent,
  CodeBracketsAccent,
  OrangePlayAccent,
  SparkStar,
  TornPaperEdge,
  TornPaperHorizontal,
} from './ScrapbookArt';

const PORT_LETTERS = [
  { char: 'P', rotate: -6, y: -4 },
  { char: 'O', rotate: 4, y: 6 },
  { char: 'R', rotate: -3, y: -2 },
  { char: 'T', rotate: 5, y: 5 },
];

const FOLIO_LETTERS = [
  { char: 'F', rotate: 4, y: 2 },
  { char: 'O', rotate: -5, y: -6 },
  { char: 'L', rotate: 3, y: 4 },
  { char: 'I', rotate: -4, y: -3 },
  { char: 'O', rotate: 6, y: 5 },
];

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative w-full min-h-[100svh] lg:min-h-[100vh] paper-grain-violet overflow-x-clip grid grid-cols-1 lg:grid-cols-12"
    >
      {/* LEFT THIRD: Warm yellow paper strip flush to top, bottom, and left edge */}
      <div className="relative lg:col-span-4 paper-grain-yellow flex items-center justify-center px-6 pt-12 pb-20 sm:pt-14 sm:pb-24 lg:py-[clamp(1.5rem,4vh,3.5rem)] lg:px-[clamp(1rem,2.5vw,3rem)] z-10">
        {/* Desktop vertical torn-paper edge stretching full height */}
        <TornPaperEdge className="hidden lg:block absolute top-0 -right-[32px] h-full w-[64px] pointer-events-none z-20" />
        {/* Mobile horizontal torn-paper edge on bottom boundary */}
        <TornPaperHorizontal
          topColor="transparent"
          bottomColor="#3B2072"
          className="lg:hidden absolute -bottom-[1px] left-0 right-0 pointer-events-none z-20"
        />

        {/* Stacked slightly tilted instant photos sized with vw & vh */}
        <div
          className="relative mx-auto select-none w-[min(74vw,270px)] h-[min(86vw,315px)] sm:w-[290px] sm:h-[345px] lg:w-[clamp(235px,min(25vw,44vh),410px)] lg:h-[clamp(305px,min(33vw,58vh),535px)]"
        >
          {/* Back instant photo (adjusting collar pose) */}
          <figure
            className="polaroid-card absolute top-0 -left-[8%] lg:-left-[6%] w-[64%] lg:w-[68%] p-[3.2%] pb-[10%] rounded-[6px] -rotate-[11deg] hover:-rotate-[7deg] hover:-translate-y-1 z-10 cursor-pointer"
            onClick={() => onNavigate('about')}
            title="About Sai"
          >
            {/* Translucent tape top-left */}
            <div
              aria-hidden="true"
              className="washi-tape absolute -top-[7%] left-[12%] w-[42%] h-[10%] -rotate-[18deg] z-20"
            />
            <div className="w-full aspect-[3/4] rounded-[3px] overflow-hidden bg-[#4A39A3] border-[2px] border-[#1B1033]">
              <img
                src="/assets/crops/sai_collar_web.jpg"
                alt="Cartoon character portrait of Sai in sunglasses and white shirt adjusting his collar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </figure>

          {/* Front instant photo (chest up, grinning & waving + "SAI'S") */}
          <figure
            className="polaroid-card absolute bottom-0 -right-[6%] lg:-right-[14%] w-[75%] lg:w-[80%] p-[3.4%] pb-[3.4%] rounded-[6px] rotate-[5deg] hover:rotate-[2deg] hover:-translate-y-1.5 z-20 cursor-pointer"
            onClick={() => onNavigate('about')}
            title="Meet Sai"
          >
            {/* Translucent tape top-center & bottom-right */}
            <div
              aria-hidden="true"
              className="washi-tape absolute -top-[6%] left-1/2 -translate-x-1/2 w-[44%] h-[10%] rotate-[4deg] z-30"
            />
            <div
              aria-hidden="true"
              className="washi-tape absolute -bottom-[4%] -right-[8%] w-[32%] h-[8%] -rotate-[34deg] z-30 opacity-90"
            />

            <div className="w-full aspect-[1/1.04] rounded-[3px] overflow-hidden bg-gradient-to-b from-[#EDE6FF] via-[#F7F3FF] to-[#DFD3FA] border-[2px] border-[#1B1033] flex items-end justify-center">
              <img
                src="/assets/crops/sai_waving_clean.png"
                alt="Sai cartoon character from the chest up grinning and waving"
                referrerPolicy="no-referrer"
                className="w-[104%] max-w-none h-[98%] object-contain object-bottom translate-y-1"
              />
            </div>

            {/* Chunky hand-drawn violet lettering on bottom border */}
            <figcaption className="pt-[4.5%] pb-[1.5%] text-center">
              <span
                className="font-display font-bold tracking-[0.04em] text-[clamp(22px,min(2.6vw,4.5vh),42px)] leading-none text-[#4E2D94] inline-block -rotate-[2deg]"
                style={{
                  textShadow: '0 2px 0 rgba(27, 16, 51, 0.14)',
                }}
              >
                SAI&rsquo;S
              </span>
            </figcaption>
          </figure>

          {/* Small playful star doodles on the yellow strip */}
          <SparkStar
            color="#FFF6DF"
            className="w-[clamp(1.5rem,min(2.4vw,4vh),2.25rem)] h-[clamp(1.5rem,min(2.4vw,4vh),2.25rem)] absolute -top-[6%] right-[4%] rotate-[12deg] pointer-events-none"
          />
          <SparkStar
            color="#FF6B2B"
            className="w-[clamp(1.3rem,min(2vw,3.4vh),1.9rem)] h-[clamp(1.3rem,min(2vw,3.4vh),1.9rem)] absolute bottom-[8%] -left-[7%] -rotate-[15deg] pointer-events-none"
          />
        </div>
      </div>

      {/* RIGHT TWO-THIRDS: Deep violet canvas filling the rest of the screen */}
      <div className="relative lg:col-span-8 flex flex-col justify-between px-6 pt-12 pb-10 sm:px-10 sm:pt-14 sm:pb-12 lg:pl-[clamp(3.75rem,6.5vw,7.5rem)] lg:pr-[clamp(2rem,4.5vw,5rem)] lg:pt-[clamp(1.75rem,4.5vh,3.75rem)] lg:pb-[clamp(1.5rem,4vh,3.25rem)] z-0">
        {/* Top-right breathing sparkle */}
        <SparkStar
          color="#FBD249"
          className="hidden sm:block w-[clamp(1.5rem,min(2.3vw,4vh),2.25rem)] h-[clamp(1.5rem,min(2.3vw,4vh),2.25rem)] absolute top-[clamp(1.5rem,5vh,3.5rem)] right-[clamp(1.75rem,4.5vw,4.5rem)] rotate-[18deg] pointer-events-none"
        />

        {/* Main title cluster */}
        <div className="flex-1 flex flex-col items-center lg:items-start justify-center my-4 lg:my-0">
          <div className="relative inline-block">
            {/* Film clapperboard accent (top-left of PORT) */}
            <ClapperboardAccent className="absolute -top-[20%] -left-[10%] sm:-top-[24%] sm:-left-[12%] lg:-top-[26%] lg:-left-[13%] w-[clamp(3.1rem,min(6.4vw,11vh),6.75rem)] -rotate-[12deg] pointer-events-none drop-shadow-[0_10px_16px_rgba(18,6,46,0.35)]" />

            {/* Orange play button accent (top-right of PORT) */}
            <OrangePlayAccent className="absolute -top-[18%] -right-[14%] sm:-right-[18%] lg:-top-[16%] lg:-right-[19%] w-[clamp(3.1rem,min(6.4vw,11vh),6.75rem)] rotate-[10deg] pointer-events-none drop-shadow-[0_10px_16px_rgba(18,6,46,0.38)]" />

            {/* Huge rounded bubbly cream lettering */}
            <h1
              className="flex flex-col items-center lg:items-start leading-none"
              aria-label="Portfolio"
            >
              <span className="flex items-baseline gap-0.5 sm:gap-1.5 text-[clamp(3.5rem,15vw,6.4rem)] lg:text-[clamp(4.6rem,min(10.8vw,18.5vh),11.4rem)] tracking-[-0.015em]">
                {PORT_LETTERS.map((item, i) => (
                  <span
                    key={`port-${i}`}
                    className="bubble-letter"
                    style={{
                      transform: `rotate(${item.rotate}deg) translateY(${item.y}px)`,
                    }}
                  >
                    {item.char}
                  </span>
                ))}
              </span>

              <span className="relative flex items-baseline gap-0.5 sm:gap-1.5 text-[clamp(3.5rem,15vw,6.4rem)] lg:text-[clamp(4.6rem,min(10.8vw,18.5vh),11.4rem)] tracking-[-0.015em] -mt-1 sm:-mt-2 lg:-mt-[0.12em] lg:ml-[0.3em]">
                {FOLIO_LETTERS.map((item, i) => (
                  <span
                    key={`folio-${i}`}
                    className="bubble-letter"
                    style={{
                      transform: `rotate(${item.rotate}deg) translateY(${item.y}px)`,
                    }}
                  >
                    {item.char}
                  </span>
                ))}
              </span>
            </h1>

            {/* Code brackets < /> accent tucked beside FOLIO */}
            <CodeBracketsAccent className="absolute -bottom-[14%] -right-[8%] sm:-right-[12%] lg:-bottom-[10%] lg:-right-[15%] w-[clamp(4.2rem,min(7.8vw,13.5vh),8rem)] rotate-[8deg] pointer-events-none drop-shadow-[0_10px_16px_rgba(18,6,46,0.36)]" />
          </div>

          {/* Subtitle under the title */}
          <p className="font-display font-semibold uppercase tracking-[0.22em] text-[clamp(11px,min(1.25vw,2.2vh),20px)] text-[#FFE072] mt-[clamp(2rem,5vh,3.75rem)] lg:ml-[1.5rem] text-center lg:text-left">
            VIDEO EDITING &amp; VIBE CODING
          </p>
        </div>

        {/* Bottom right: Three rounded sticker-style buttons */}
        <nav
          aria-label="Portfolio sections"
          className="flex flex-wrap items-center justify-center lg:justify-end gap-3 sm:gap-4 mt-8 lg:mt-[clamp(0.75rem,2.2vh,1.75rem)]"
        >
          <button
            type="button"
            onClick={() => onNavigate('works')}
            className="sticker-btn font-display font-bold text-[clamp(15px,min(1.3vw,2.3vh),20px)] px-[clamp(1.35rem,2vw,2.1rem)] py-[clamp(0.6rem,1.25vh,0.9rem)] rounded-full bg-[#FBD249] hover:bg-[#FFE072] text-[#1B1033] whitespace-nowrap shrink-0 -rotate-[2deg] hover:rotate-0 cursor-pointer"
          >
            Works
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="sticker-btn font-display font-bold text-[clamp(15px,min(1.3vw,2.3vh),20px)] px-[clamp(1.35rem,2vw,2.1rem)] py-[clamp(0.6rem,1.25vh,0.9rem)] rounded-full bg-[#FF6B2B] hover:bg-[#FF7F47] text-[#FFF6DF] whitespace-nowrap shrink-0 rotate-[2deg] hover:rotate-0 cursor-pointer"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="sticker-btn font-display font-bold text-[clamp(15px,min(1.3vw,2.3vh),20px)] px-[clamp(1.35rem,2vw,2.1rem)] py-[clamp(0.6rem,1.25vh,0.9rem)] rounded-full bg-[#FFF6DF] hover:bg-white text-[#3B2072] whitespace-nowrap shrink-0 -rotate-[1.5deg] hover:rotate-0 cursor-pointer"
          >
            About Me
          </button>
        </nav>
      </div>
    </section>
  );
}
