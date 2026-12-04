"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Globe,
  Layers,
  Linkedin,
  Mail,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";

const HERO_STATS = [
  { value: "89,000+", label: "Validators" },
  { value: "4000+", label: "TPS" },
  { value: "21+", label: "Global Nodes" },
  { value: "3s", label: "Avg Block Time" },
];

const CORE_INFRA = [
  {
    icon: Layers,
    title: "Scalable Infrastructure",
    description:
      "MST is a Layer 1 blockchain that runs on its dedicated network. As the ecosystem grows, the chain keeps pace with smooth performance everywhere.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Transactions",
    description:
      "Every transaction on MST is validated by a distributed network of nodes working together—like record-keepers where no entry can ever be faked.",
  },
  {
    icon: Code2,
    title: "Developer Friendly",
    description:
      "Clean APIs, proper documentation, and ready-to-use testing environments so developers go from idea to live product without weeks of setup.",
  },
  {
    icon: Globe,
    title: "Decentralized World",
    description:
      "MST isn't controlled by any single company or server. Shared ownership across global node operators makes the network stronger over time.",
  },
];

interface TeamMember {
  name: string;
  role: string;
  initials: string;
  avatar: string;
  bio: string;
  connectHref?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Pramod Borate",
    role: "Chairman & Founder Director",
    initials: "PB",
    avatar: "/images/team/kalika.jpg",
    bio: "He leads MST Blockchain with a strong focus on building a scalable, reliable, and user-centric blockchain ecosystem. He drives the vision across protocol development, product innovation, and ecosystem growth, ensuring MST remains production-ready and accessible for real-world adoption. Beyond his leadership role, Pramod is passionate about simplifying complex systems into practical solutions and actively mentors emerging builders in the Web3 space, helping them turn ideas into impactful products.",
    connectHref:
      "https://www.linkedin.com/in/pramod-borate?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    name: "Swapnil Dere",
    role: "Director",
    initials: "SD",
    avatar: "/images/team/kamlesh.jpg",
    bio: "He plays a key role in shaping the technical vision and system architecture of MST Blockchain, ensuring the platform is scalable, secure, and future-ready. He focuses on building a robust foundation that balances performance, reliability, and seamless composability for developers and users. Driven by precision and innovation, he is committed to providing a developer-friendly ecosystem that supports continuous growth and real-world adoption.",
    connectHref: "https://mstblockchain.com/about-us#",
  },
  {
    name: "Mahendra Dhomase",
    role: "Chief Financial Officer (CFO)",
    initials: "MD",
    avatar: "/images/team/mahendra.jpg",
    bio: "He oversees financial strategy and operations at MST Blockchain, ensuring sustainable growth, capital efficiency, and long-term value creation. He manages financial planning, investor relations, and regulatory compliance, aligning financial decisions with MST’s strategic vision. With a focus on scaling Web3 ventures, he plays a critical role in budgeting, fundraising, and risk management, helping position MST Blockchain as a financially resilient and growth-driven ecosystem.",
    connectHref:
      "https://www.linkedin.com/in/mahendra-dhomase?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    name: "Kamlesh Nagware",
    role: "Director",
    initials: "KN",
    avatar: "/images/team/kamlesh.jpg",
    bio: "He plays a vital role in strengthening the security, reliability, and core infrastructure of MST Blockchain. He focuses on developing secure smart contract patterns and robust system primitives that enable teams to build with confidence and efficiency on the MST ecosystem. Beyond development, he contributes by creating reference implementations, testing frameworks, and practical guides, turning best practices into scalable and repeatable development processes.",
    connectHref:
      "https://www.linkedin.com/in/kamlesh-nagware-1456094b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    name: "Kalika Mishra",
    role: "Chief Technology Officer (CTO)",
    initials: "KM",
    avatar: "/images/team/kalika.jpg",
    bio: "He leads the technical vision at MST Blockchain, driving the development of a scalable, secure, and high-performance blockchain infrastructure. He works across protocol engineering, system architecture, and integrations to ensure MST remains robust, efficient, and future-ready. Passionate about building cutting-edge systems, he is committed to advancing MST as a developer-friendly and production-grade Web3 ecosystem.",
    connectHref:
      "https://www.linkedin.com/in/kalika-prasad-mishra-036b27103?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    name: "Ashish Kumar Jain",
    role: "Chief Marketing Officer (CMO)",
    initials: "AJ",
    avatar: "/images/team/ashish.jpg",
    bio: "He leads the marketing vision at MST Blockchain, driving brand strategy, growth initiatives, and global outreach. He focuses on positioning MST as a trusted and innovative Web3 ecosystem, bridging technology with real-world adoption. Passionate about building impactful brands, he is committed to creating a premium, accessible, and growth-driven presence for MST in the global blockchain landscape.",
    connectHref:
      "https://www.linkedin.com/in/c2ashish?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    name: "Suresh Nair",
    role: "Chief Operating Officer (COO)",
    initials: "SN",
    avatar: "/images/team/mahendra.jpg",
    bio: "He oversees operations at MST Blockchain, ensuring seamless alignment between product strategy, execution, and user experience. He plays a key role in shaping how builders and community members interact with the ecosystem, making MST intuitive, accessible, and efficient at every touchpoint. Driven by a vision of providing a premium and user-centric experience, he ensures that every interaction within MST reflects quality, precision, and ease of use.",
    connectHref: "https://mstblockchain.com/about-us#",
  },
  {
    name: "Prasanna Lohar",
    role: "Technical Advisor",
    initials: "PL",
    avatar: "/images/team/kalika.jpg",
    bio: "He supports MST Blockchain by bringing deep technical insights and strategic direction to the platform’s development and ecosystem growth. He focuses on strengthening the technical foundation, guiding architecture decisions, and ensuring the scalability, security, and long-term sustainability of the blockchain infrastructure.",
  },
  {
    name: "Adv. Ishita Sharma",
    role: "Legal Advisor",
    initials: "IS",
    avatar: "/images/team/ashish.jpg",
    bio: "Ishita Sharma advises MST Blockchain on legal frameworks, compliance strategies, and regulatory alignment within the evolving Web3 ecosystem. Her expertise ensures that innovation is backed by robust legal foundations, enabling secure, compliant, and scalable growth across markets.",
  },
  {
    name: "Ali Asgar Abbas",
    role: "Technical Advisor",
    initials: "AA",
    avatar: "/images/team/kamlesh.jpg",
    bio: "He brings strategic and technical guidance to MST Blockchain, building on his prior role leading VeriDoc Global's Malaysia operations and development team. With a background spanning blockchain product development, enterprise adoption, and Web3 go-to-market strategy, he supports MST Blockchain's efforts to build secure, scalable, and enterprise-ready solutions.",
    connectHref:
      "https://www.linkedin.com/in/aliasgarabbas?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
];

const WHY_BUILDERS = [
  "Lightning Fast (4000+ TPS)",
  "Near Zero Gas Fees",
  "EVM Compatible",
  "Enterprise Grade Security",
  "24/7 Developer Support",
  "Growing Global Ecosystem",
];

export default function AboutPage() {
  const { isLight } = useTheme();
  const [activeMemberIdx, setActiveMemberIdx] = useState<number>(0);
  const teamSectionRef = useRef<HTMLElement | null>(null);

  const safeIdx = Math.min(activeMemberIdx, TEAM_MEMBERS.length - 1);
  const activeMember = TEAM_MEMBERS[safeIdx] ?? TEAM_MEMBERS[0];

  const scrollToMember = (idx: number) => {
    const clamped = Math.max(0, Math.min(TEAM_MEMBERS.length - 1, idx));
    setActiveMemberIdx(clamped);
    const el = teamSectionRef.current;
    if (!el || TEAM_MEMBERS.length <= 1) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY =
      sectionTop + (clamped / (TEAM_MEMBERS.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const el = teamSectionRef.current;
      if (!el || TEAM_MEMBERS.length <= 1) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const nextIdx = Math.round(progress * (TEAM_MEMBERS.length - 1));
      setActiveMemberIdx(nextIdx);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] theme-page-shell">
      <Header />

      <main className="flex-1 overflow-x-clip pt-20">
        {/* 1. Framed Dark Atmospheric Hero (matching Nura About Us layout) */}
        <section
          aria-label="About MST Blockchain Hero"
          className="w-full py-4 sm:py-6 px-3 sm:px-6"
        >
          <div className="theme-keep-dark relative mx-auto max-w-[1380px] min-h-[calc(100vh-7.5rem)] lg:min-h-[680px] rounded-[22px] overflow-hidden bg-[#0A0B0E] border border-white/12 flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
            {/* Background Mountain Image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <img
                src="/images/hero-alpenglow.jpg"
                alt=""
                className="h-full w-full object-cover object-center opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#08090C]/35 via-[#08090C]/20 to-[#08090C]/75" />
            </div>

            {/* Top Spacer */}
            <div className="h-6" />

            {/* Centered Display Title */}
            <div className="relative z-10 px-6 text-center max-w-[780px] mx-auto my-auto py-12">
              <h1
                className="text-[44px] sm:text-[62px] lg:text-[74px] font-semibold leading-[1.02] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
                style={{
                  fontFamily:
                    'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif',
                }}
              >
                About MST Blockchain
              </h1>

              <p className="mt-4 text-[15px] sm:text-[17px] leading-[1.6] text-white/90 max-w-[600px] mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                Redefining digital systems with speed, trust, and
                decentralization for the next generation of global economies.
              </p>
            </div>

            {/* Subtle Bottom Telemetry Strip inside Hero Frame */}
            <div className="relative z-10 border-t border-white/12 bg-black/45 backdrop-blur-md">
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-white/12">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="px-6 py-4 flex items-baseline justify-center gap-2"
                  >
                    <span className="text-[20px] sm:text-[24px] font-bold tracking-[-0.02em] text-white">
                      {stat.value}
                    </span>
                    <span className="text-[12px] font-medium text-white/65">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Principles / Mission, Vision & Core Infrastructure (Nura Minimal Card Grid) */}
        <section
          aria-label="Mission, Vision and Core Infrastructure"
          className="w-full py-12 sm:py-16 px-3 sm:px-6"
        >
          <div
            className={`mx-auto max-w-[1380px] rounded-[22px] border p-7 sm:p-12 lg:p-16 flex flex-col gap-12 ${
              isLight
                ? "bg-[#F4F3EF] border-black/8"
                : "bg-[#090B0F] border-white/10"
            }`}
          >
            {/* Small Muted Pill + Two-Tone Statement */}
            <div className="max-w-[680px] flex flex-col items-start gap-5">
              <span
                className={`inline-block rounded-[6px] px-3 py-1 text-[11.5px] font-semibold tracking-[-0.01em] ${
                  isLight
                    ? "bg-black/[0.06] text-[#4B5563]"
                    : "bg-white/[0.07] text-[#9AA3A6]"
                }`}
              >
                Principles
              </span>

              <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-medium leading-[1.18] tracking-[-0.025em] text-[#ffffff]">
                MST is built on a simple idea:{" "}
                <span className="text-[#9AA3A6]">
                  blockchain should feel practical, not overwhelming.
                </span>{" "}
                We focus on real-world scale.
              </h2>
            </div>

            {/* Mission & Vision Minimal Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  icon: Target,
                  title: "Our Mission",
                  body: "We are here to make blockchain practical. Not just for crypto enthusiasts or expert developers, but for any business or individual who wants a reliable digital network they can actually use. MST gives developers the tools to build fast, businesses the infrastructure they can count on, and everyday users a secure place to participate in the growing Web3 world.",
                },
                {
                  icon: Compass,
                  title: "Our Vision",
                  body: "We see a future where digital systems are open, transparent, and built on trust. MST is working to bridge traditional tech with decentralized networks so that neither world has to compromise. Our goal is to create a global platform where developers and companies can build the next generation of digital services—ones that are fast, fair, and built to last.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`rounded-[16px] border p-7 sm:p-8 min-h-[240px] flex flex-col justify-between gap-10 ${
                      isLight
                        ? "bg-white border-black/8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
                        : "bg-[#11141B] border-white/10"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${
                        isLight
                          ? "bg-[#111315] text-white"
                          : "bg-[#e22b35] text-white"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div>
                      <h3 className="text-[20px] font-bold tracking-[-0.015em] text-[#ffffff]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.65] text-[#9AA3A6]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Core Infrastructure 4-Card Minimal Row (Clarity / Adaptability / Focus style) */}
            <div className="flex flex-col gap-5 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#ffffff]">
                  Core Infrastructure
                </h3>
                <p className="text-[13.5px] text-[#9AA3A6]">
                  Every part of MST is built to handle real-world workloads.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CORE_INFRA.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`rounded-[16px] border p-6 min-h-[240px] flex flex-col justify-between gap-10 transition-colors ${
                        isLight
                          ? "bg-white border-black/8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:border-[#e22b35]/40"
                          : "bg-[#11141B] border-white/10 hover:border-[#e22b35]/45"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-[9px] flex items-center justify-center ${
                          isLight
                            ? "bg-[#111315] text-white"
                            : "bg-[#1A1F29] border border-white/12 text-[#e22b35]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>

                      <div>
                        <h4 className="text-[17px] font-bold tracking-[-0.015em] text-[#ffffff]">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-[13px] leading-[1.55] text-[#9AA3A6]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Our Team — Full-Screen Sticky Scroll Spotlight */}
        <section
          ref={teamSectionRef}
          aria-label="Meet the MST Builders"
          className="relative w-full h-[340vh] overflow-clip"
        >
          <style>{`
            @keyframes mstTeamCardIn {
              from {
                opacity: 0;
                transform: translate3d(0, 18px, 0) scale(0.985);
              }
              to {
                opacity: 1;
                transform: translate3d(0, 0, 0) scale(1);
              }
            }
            @keyframes mstTeamNameIn {
              from {
                opacity: 0;
                transform: translate3d(0, 10px, 0);
              }
              to {
                opacity: 1;
                transform: translate3d(0, 0, 0);
              }
            }
          `}</style>

          <div
            className={`sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-6 sm:pb-8 border-t border-b ${
              isLight
                ? "bg-[#F7F6F2] border-black/10"
                : "bg-[#050609] border-white/10"
            }`}
          >
            {/* Giant Watermarked Background Name + Faded Portrait Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-16 bottom-24 flex items-center justify-center overflow-hidden"
            >
              <span
                key={`bg-name-${activeMember.name}`}
                style={{
                  animation:
                    "mstTeamNameIn 450ms cubic-bezier(0.22, 1, 0.36, 1) both",
                }}
                className={`text-[68px] sm:text-[120px] lg:text-[165px] font-black uppercase tracking-[-0.04em] whitespace-nowrap select-none ${
                  isLight ? "text-black/[0.045]" : "text-white/[0.04]"
                }`}
              >
                {activeMember.name}
              </span>

              <div
                key={`bg-portrait-${activeMember.name}`}
                style={{
                  animation:
                    "mstTeamNameIn 480ms cubic-bezier(0.22, 1, 0.36, 1) both",
                }}
                className="absolute inset-x-0 bottom-0 top-10 flex items-center justify-center"
              >
                <div className="relative w-[360px] h-[420px] sm:w-[460px] sm:h-[520px]">
                  <img
                    src={activeMember.avatar}
                    alt=""
                    className={`w-full h-full object-cover object-top grayscale ${
                      isLight
                        ? "opacity-[0.22] mix-blend-multiply"
                        : "opacity-[0.28]"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 ${
                      isLight
                        ? "bg-gradient-to-t from-[#F7F6F2] via-[#F7F6F2]/25 to-[#F7F6F2]/60"
                        : "bg-gradient-to-t from-[#050609] via-[#050609]/25 to-[#050609]/65"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Top Header Row (Clean Title + Crimson Underline + See our Team) */}
            <div className="relative z-20 editorial-container w-full flex items-center justify-between gap-4">
              <div>
                <h2 className="text-[24px] sm:text-[32px] font-medium leading-[1.1] tracking-[-0.025em] text-[#ffffff]">
                  Meet the MST Builders
                </h2>
                <div className="mt-2.5 w-10 h-[2.5px] rounded-full bg-[#e22b35]" />
              </div>

              <BrandButton
                href="https://mstblockchain.com/teams"
                external
                tone={isLight ? "dark" : "light"}
                size="compact"
              >
                See our Team
              </BrandButton>
            </div>

            {/* Bottom-Anchored Horizontal Track: Circular Portraits + Active Card */}
            <div className="relative z-20 w-full mt-auto flex flex-col gap-5 px-4">
              <div className="relative w-full flex items-center justify-center">
                {/* Horizontal Hairline Rule */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px ${
                    isLight ? "bg-black/10" : "bg-white/10"
                  }`}
                />

                <div className="relative z-10 w-full max-w-[1320px] flex items-center justify-center gap-6 lg:gap-10">
                  {/* Left Inactive Circular Portraits */}
                  <div className="hidden md:flex items-center gap-6 lg:gap-10">
                    {[-2, -1].map((offset) => {
                      const idx = safeIdx + offset;
                      if (idx < 0) {
                        return <div key={offset} className="w-20 h-20" />;
                      }
                      const m = TEAM_MEMBERS[idx];
                      return (
                        <button
                          key={m.name}
                          type="button"
                          onClick={() => scrollToMember(idx)}
                          title={`${m.name} — ${m.role}`}
                          className={`group w-20 h-20 lg:w-24 lg:h-24 rounded-full border-2 overflow-hidden transition-all duration-300 cursor-pointer hover:scale-105 ${
                            isLight
                              ? "bg-white border-black/10 hover:border-[#e22b35] shadow-md"
                              : "bg-[#11141B] border-white/15 hover:border-[#e22b35] shadow-lg"
                          }`}
                        >
                          <img
                            src={m.avatar}
                            alt={m.name}
                            className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-300"
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Bottom-Center Detail Card (Matching Reference Layout) */}
                  <div className="relative w-full max-w-[500px] pt-8">
                    <div
                      key={activeMember.name}
                      style={{
                        animation:
                          "mstTeamCardIn 420ms cubic-bezier(0.22, 1, 0.36, 1) both",
                      }}
                      className={`rounded-t-[18px] rounded-b-[32px] border p-6 sm:p-7 shadow-[0_28px_80px_rgba(0,0,0,0.25)] ${
                        isLight
                          ? "bg-white border-black/10 text-[#111315]"
                          : "bg-[#0E1118]/95 border-white/15 text-white backdrop-blur-md"
                      }`}
                    >
                      <div className="flex items-start gap-5">
                        {/* Overlapping Square Portrait */}
                        <div
                          className={`w-20 h-20 sm:w-24 sm:h-24 -mt-12 rounded-[12px] overflow-hidden border-2 shrink-0 shadow-lg ${
                            isLight
                              ? "border-white bg-[#F4F3EF]"
                              : "border-[#0E1118] bg-[#161B24]"
                          }`}
                        >
                          <img
                            src={activeMember.avatar}
                            alt={activeMember.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#ffffff] truncate">
                            {activeMember.name}
                          </h3>
                          <p className="text-[13px] font-medium text-[#9AA3A6] truncate">
                            {activeMember.role}
                          </p>

                          {/* X, LinkedIn, Email Icons */}
                          <div className="mt-2.5 flex items-center gap-3">
                            <a
                              href="https://x.com/mstblockchain"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${activeMember.name} on X`}
                              className="text-[#9AA3A6] hover:text-[#e22b35] transition-colors"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                className="w-3.5 h-3.5"
                                fill="currentColor"
                              >
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                              </svg>
                            </a>
                            <a
                              href={
                                activeMember.connectHref ??
                                "https://www.linkedin.com/company/mstblockchain"
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${activeMember.name} on LinkedIn`}
                              className="text-[#9AA3A6] hover:text-[#e22b35] transition-colors"
                            >
                              <Linkedin className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href="mailto:connect@mstblockchain.com"
                              aria-label={`Email ${activeMember.name}`}
                              className="text-[#9AA3A6] hover:text-[#e22b35] transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Hairline Divider */}
                      <div
                        className={`my-4 h-px ${
                          isLight ? "bg-black/8" : "bg-white/10"
                        }`}
                      />

                      <p
                        className={`text-[13px] sm:text-[13.5px] leading-[1.6] line-clamp-4 ${
                          isLight ? "text-[#4B5563]" : "text-[#B8C0CC]"
                        }`}
                      >
                        {activeMember.bio}
                      </p>

                      {/* Bottom Action Row */}
                      <div className="mt-5 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label="Previous team member"
                            disabled={safeIdx === 0}
                            onClick={() => scrollToMember(safeIdx - 1)}
                            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                              isLight
                                ? "border-black/12 text-[#111315] hover:border-[#e22b35]"
                                : "border-white/15 text-white hover:border-[#e22b35]"
                            }`}
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next team member"
                            disabled={safeIdx === TEAM_MEMBERS.length - 1}
                            onClick={() => scrollToMember(safeIdx + 1)}
                            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                              isLight
                                ? "border-black/12 text-[#111315] hover:border-[#e22b35]"
                                : "border-white/15 text-white hover:border-[#e22b35]"
                            }`}
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <a
                          href={
                            activeMember.connectHref ??
                            "https://mstblockchain.com/teams"
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#e22b35] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#c8232c] transition-colors"
                        >
                          <span>View Profile</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Inactive Circular Portraits */}
                  <div className="hidden md:flex items-center gap-6 lg:gap-10">
                    {[1, 2].map((offset) => {
                      const idx = safeIdx + offset;
                      if (idx >= TEAM_MEMBERS.length) {
                        return <div key={offset} className="w-20 h-20" />;
                      }
                      const m = TEAM_MEMBERS[idx];
                      return (
                        <button
                          key={m.name}
                          type="button"
                          onClick={() => scrollToMember(idx)}
                          title={`${m.name} — ${m.role}`}
                          className={`group w-20 h-20 lg:w-24 lg:h-24 rounded-full border-2 overflow-hidden transition-all duration-300 cursor-pointer hover:scale-105 ${
                            isLight
                              ? "bg-white border-black/10 hover:border-[#e22b35] shadow-md"
                              : "bg-[#11141B] border-white/15 hover:border-[#e22b35] shadow-lg"
                          }`}
                        >
                          <img
                            src={m.avatar}
                            alt={m.name}
                            className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-300"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Dot Navigation */}
              <div className="flex items-center justify-center gap-1.5">
                {TEAM_MEMBERS.map((m, idx) => (
                  <button
                    key={m.name}
                    type="button"
                    aria-label={`Select ${m.name}`}
                    onClick={() => scrollToMember(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      safeIdx === idx
                        ? "w-6 bg-[#e22b35]"
                        : isLight
                          ? "w-1.5 bg-black/20 hover:bg-black/40"
                          : "w-1.5 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
