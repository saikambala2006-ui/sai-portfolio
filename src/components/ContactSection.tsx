import { type FormEvent, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { SparkStar } from './ScrapbookArt';

const CONTACT_EMAIL = 'saikambala2006@gmail.com';
const PROJECT_TYPES = ['Video Editing', 'Vibe Coding', 'Both / Collab'] as const;
type ProjectType = (typeof PROJECT_TYPES)[number];

interface SavedMessage {
  name: string;
  email: string;
  type: ProjectType;
  message: string;
  sentAt: string;
}

const STORAGE_KEY = 'sai_portfolio_last_note';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>('Video Editing');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedNote, setSubmittedNote] = useState<SavedMessage | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedMessage) : null;
    } catch {
      return null;
    }
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Fallback selection copy ignored gracefully if clipboard restricted
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and a quick note about your project.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const note: SavedMessage = {
      name: name.trim(),
      email: email.trim(),
      type: projectType,
      message: message.trim(),
      sentAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(note));
    } catch {
      // Storage unavailable
    }
    setError('');
    setSubmittedNote(note);
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleSendAnother = () => {
    setSubmittedNote(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="contact"
      className="relative paper-grain-cream py-20 sm:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="relative rounded-[28px] border-[3px] border-[#1B1033] overflow-hidden shadow-[0_12px_0_rgba(27,16,51,0.12),0_26px_48px_-18px_rgba(27,16,51,0.3)] grid grid-cols-1 lg:grid-cols-12">
          {/* Left warm yellow card */}
          <div className="lg:col-span-5 paper-grain-yellow p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-10 border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[#1B1033] relative">
            <SparkStar
              color="#FFF6DF"
              className="w-7 h-7 absolute top-6 right-6 rotate-[14deg] pointer-events-none"
            />
            <div>
              <p className="font-display font-semibold text-sm tracking-[0.14em] uppercase text-[#3B2072] mb-2">
                Contact
              </p>
              <h2
                className="font-display font-bold text-[clamp(2rem,3.6vw,3rem)] leading-[1.04] text-[#1B1033] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Got a reel to cut or an idea to vibe-code?
              </h2>
              <p className="text-[15px] leading-relaxed text-[#1B1033]/80 max-w-[42ch]">
                Drop a quick note with your timeline, style references, or project goal. I reply
                fast to creative edits, collabs, and interactive web builds.
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-display font-semibold text-xs uppercase tracking-[0.12em] text-[#3B2072]">
                Direct Email
              </p>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#1B1033] hover:text-[#3B2072] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFDF8] hover:bg-[#3B2072] hover:text-[#FFF6DF] text-[#1B1033] border-2 border-[#1B1033] font-display font-semibold text-sm transition-colors self-start cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Email Copied' : 'Copy Email'}
                </button>
              </div>
            </div>
          </div>

          {/* Right crisp cream note form */}
          <div className="lg:col-span-7 bg-[#FFFDF8] p-8 sm:p-10 lg:p-12">
            {submittedNote ? (
              <div className="h-full flex flex-col justify-center items-start gap-5 py-6">
                <div className="relative bg-[#EEE7FF] rounded-2xl border-[2.5px] border-[#1B1033] p-6 w-full">
                  <div
                    aria-hidden="true"
                    className="washi-tape absolute -top-3 left-8 w-20 h-5 -rotate-[3deg]"
                  />
                  <p className="font-display font-bold text-2xl text-[#3B2072] mb-2">
                    Note saved on Sai&rsquo;s desk!
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#1B1033]/80 mb-4">
                    Thanks, <span className="font-semibold text-[#1B1033]">{submittedNote.name}</span>.
                    Your <span className="font-semibold text-[#1B1033]">{submittedNote.type}</span>{' '}
                    inquiry is tucked in locally for review — you can also email{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `[${submittedNote.type}] Project note from ${submittedNote.name}`
                      )}&body=${encodeURIComponent(submittedNote.message)}`}
                      className="underline font-semibold text-[#3B2072]"
                    >
                      {CONTACT_EMAIL}
                    </a>{' '}
                    directly.
                  </p>
                  <p className="text-xs text-[#1B1033]/65 font-medium tabular-nums">
                    Saved {submittedNote.sentAt} · {submittedNote.email}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSendAnother}
                  className="sticker-btn font-display font-bold text-base px-6 py-2.5 rounded-full bg-[#FBD249] text-[#1B1033] cursor-pointer"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="font-display font-semibold text-sm text-[#1B1033]">
                      Your Name
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF5E8] border-2 border-[#1B1033] text-[15px] text-[#1B1033] placeholder:text-[#1B1033]/40 focus:outline-none focus:ring-3 focus:ring-[#FBD249]"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="font-display font-semibold text-sm text-[#1B1033]">
                      Email Address
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF5E8] border-2 border-[#1B1033] text-[15px] text-[#1B1033] placeholder:text-[#1B1033]/40 focus:outline-none focus:ring-3 focus:ring-[#FBD249]"
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <span className="font-display font-semibold text-sm text-[#1B1033] block">
                    What are we making?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          className={`font-display font-semibold text-sm px-4 py-2 rounded-xl border-2 border-[#1B1033] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#3B2072] text-[#FFF6DF]'
                              : 'bg-[#FAF5E8] text-[#1B1033] hover:bg-[#FBD249]/50'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="block space-y-1.5">
                  <span className="font-display font-semibold text-sm text-[#1B1033]">
                    Project Note
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick idea, length of edit, or what you want to build..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF5E8] border-2 border-[#1B1033] text-[15px] text-[#1B1033] placeholder:text-[#1B1033]/40 focus:outline-none focus:ring-3 focus:ring-[#FBD249] resize-y"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-sm font-semibold text-[#C23B00]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="sticker-btn inline-flex items-center justify-center gap-2 font-display font-bold text-base px-8 py-3 rounded-full bg-[#FF6B2B] hover:bg-[#FF7F47] text-[#FFF6DF] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Note
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
