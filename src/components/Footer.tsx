import { useState, useEffect } from "react";
import { EnvelopeSimple, LinkedinLogo, GithubLogo, ArrowRight, Copy, Check, Clock } from "@phosphor-icons/react";
import { toast } from "sonner";

const Footer = () => {
  const [time, setTime] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to Addis Ababa local time (Africa/Addis_Ababa, UTC+3)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Africa/Addis_Ababa",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("natnaeltewodros03@gmail.com");
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="py-24 border-t border-border/60 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Contact CTA Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
          
          <div className="lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground block mb-3 font-mono">
              05 / Get In Touch
            </span>
            <p className="font-display font-bold text-2xl sm:text-4xl text-foreground leading-snug max-w-3xl mb-8">
              Ready to work together? Let's talk about projects, full-time engineering roles, and collaborations. Feel free to reach out anytime.
            </p>

            {/* Quick Action Pill Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              
              {/* Email Pill (Mailto) */}
              <a
                href="mailto:natnaeltewodros03@gmail.com"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-border/80 bg-card hover:bg-foreground hover:text-background text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <EnvelopeSimple size={18} weight="duotone" />
                <span>natnaeltewodros03@gmail.com</span>
                <ArrowRight size={14} weight="bold" className="group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-border/80 bg-muted/60 hover:bg-muted text-foreground active:scale-95 text-xs font-semibold uppercase tracking-wider transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={16} weight="bold" className="text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} weight="duotone" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              {/* LinkedIn Pill */}
              <a
                href="https://www.linkedin.com/in/natnael-tewodros/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border/80 bg-card hover:bg-foreground hover:text-background text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <LinkedinLogo size={18} weight="duotone" />
                <span>LinkedIn</span>
                <ArrowRight size={14} weight="bold" className="group-hover:translate-x-1 transition-transform" />
              </a>

              {/* GitHub Pill */}
              <a
                href="https://github.com/Natnael-Tewodros"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border/80 bg-card hover:bg-foreground hover:text-background text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <GithubLogo size={18} weight="duotone" />
                <span>GitHub</span>
                <ArrowRight size={14} weight="bold" className="group-hover:translate-x-1 transition-transform" />
              </a>

            </div>
          </div>

          {/* Location, Availability & Local Clock Card */}
          <div className="lg:col-span-4 flex flex-col justify-end items-start lg:items-end">
            <div className="p-6 rounded-2xl border border-border/60 bg-card/60 w-full text-left shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border/60">
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <Clock size={14} weight="duotone" className="text-sky-400" />
                  Local Time (UTC+3)
                </span>
                <span className="text-xs font-mono font-bold text-foreground">
                  {time || "Loading..."}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Addis Ababa, Ethiopia
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Open for remote full-stack roles worldwide & engineering collaborations.
              </p>
            </div>
          </div>

        </div>

        {/* Monumental Chromatic Footer Signature Title */}
        <div className="pt-12 border-t border-border/60 text-center select-none overflow-hidden">
          <h1 className="font-display font-black text-4xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-tighter chromatic-text text-foreground leading-none">
            NATNAEL TEWODROS
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 text-xs font-mono uppercase tracking-wider text-muted-foreground">
            <span>© {new Date().getFullYear()} Natnael Tewodros. All rights reserved.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
