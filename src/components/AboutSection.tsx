import { HIGHLIGHTS, TOOLKIT_GROUPS, WORKFLOW_STEPS } from '../data/projects';
import { SparkStar } from './ScrapbookArt';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative paper-grain-violet text-[#FFF6DF] py-20 sm:py-24 px-5 sm:px-8 lg:px-12 overflow-x-clip"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Taped character sticker sheet showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px]">
              {/* Main taped full-body cutout */}
              <div className="relative polaroid-card rounded-[16px] p-4 pb-5 -rotate-[2.5deg] bg-[#FBD249]">
                <div
                  aria-hidden="true"
                  className="washi-tape absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-7 rotate-[3deg] z-20"
                />
                <div className="rounded-[10px] bg-gradient-to-b from-[#FFF9E6] to-[#F4E6C2] border-[2px] border-[#1B1033] p-4 flex items-center justify-center">
                  <img
                    src="/assets/crops/sai_waving_full_clean.png"
                    alt="Full-body cartoon illustration of Sai waving in sunglasses, white rolled-sleeve shirt, dark trousers, and sneakers"
                    referrerPolicy="no-referrer"
                    className="h-[310px] sm:h-[340px] w-auto object-contain"
                  />
                </div>
                <p className="font-display font-bold text-center text-[#3B2072] text-lg mt-3 tracking-wide">
                  Hey, I&rsquo;m Sai
                </p>
              </div>

              {/* Small tucked second pose card */}
              <div className="polaroid-card hidden sm:block absolute -bottom-8 -right-10 w-[124px] p-2 pb-4 rounded-[10px] rotate-[9deg] bg-[#FFFDF8] z-20">
                <div
                  aria-hidden="true"
                  className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-4 -rotate-[6deg]"
                />
                <div className="aspect-square rounded-[4px] bg-[#EEE7FF] border-[1.5px] border-[#1B1033] overflow-hidden flex items-end justify-center">
                  <img
                    src="/assets/crops/sai_crossed_clean.png"
                    alt="Sai cartoon pose with arms crossed"
                    referrerPolicy="no-referrer"
                    className="w-[105%] h-[105%] object-contain object-bottom"
                  />
                </div>
              </div>

              <SparkStar
                color="#FF6B2B"
                className="w-8 h-8 absolute -top-6 -left-6 -rotate-[12deg] pointer-events-none"
              />
            </div>
          </div>

          {/* Right: Bio, workflow, toolkit */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="font-display font-semibold text-sm tracking-[0.14em] uppercase text-[#FFE072] mb-2">
                About Me
              </p>
              <h2
                className="font-display font-bold text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.05] text-[#FFF6DF] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Editing tight cuts by ear, building playful web tools by vibe
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#FFF6DF]/85 max-w-[60ch]">
                I love turning rough footage and half-formed ideas into crisp, energetic
                experiences people actually remember. On the video side, I focus on beat-synced
                pacing, clean sound design, and bold captions. On the web side, I vibe-code
                interactive tools and personality-first sites that feel tactile instead of generic.
              </p>
            </div>

            {/* Workflow steps */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="bg-[#2D175A] rounded-2xl p-5 border-[2px] border-[#FFF6DF]/18"
                >
                  <span className="font-display font-bold text-lg text-[#FBD249] tabular-nums block mb-1.5">
                    {step.number}. {step.title}
                  </span>
                  <p className="text-sm leading-relaxed text-[#FFF6DF]/80">{step.description}</p>
                </div>
              ))}
            </div>

            {/* Toolkit clean unboxed lists */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#FFF6DF]/15">
              {TOOLKIT_GROUPS.map((group) => (
                <div key={group.heading} className="pt-4">
                  <h3 className="font-display font-bold text-base text-[#FFE072] mb-2">
                    {group.heading}
                  </h3>
                  <p className="text-sm leading-7 text-[#FFF6DF]/85">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-width highlight strip below the split */}
        <div className="mt-16 pt-10 border-t border-[#FFF6DF]/18 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <p className="font-display font-bold text-[clamp(2rem,3.5vw,2.75rem)] leading-none text-[#FBD249] tabular-nums mb-1.5">
                {item.value}
              </p>
              <p className="text-sm font-medium text-[#FFF6DF]/80">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
