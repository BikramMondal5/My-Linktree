"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ExternalLink, GraduationCap } from "lucide-react"
import Image from "next/image"

// Types
interface LinkItem {
  title: string
  description?: string
  href: string
  iconUrl?: string
  logoText?: string
  icon?: React.ElementType
}

interface SocialItem {
  href: string
  ariaLabel: string
  iconPath: string
}

// Data
const linksData: LinkItem[] = [
  {
    title: "GitHub",
    description: "View my projects",
    href: "https://github.com/BikramMondal5",
    iconUrl: "https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg",
  },
  {
    title: "LinkedIn",
    description: "Connect with me professionally",
    href: "https://www.linkedin.com/in/bikram-mondal-a2bb18343",
    logoText: "in",
  },
  {
    title: "Portfolio",
    description: "Explore my work",
    href: "https://bikram-dot-dev.vercel.app",
    iconUrl: "https://bikram-dot-dev.vercel.app/icons/reactz-logo.png",
  },
  // {
  //   title: "LeetCode",
  //   description: "View my problem-solving skills",
  //   href: "",
  //   logoText: "</>",
  // },
  // {
  //   title: "GeeksforGeeks",
  //   description: "View my coding journey",
  //   href: "",
  //   iconUrl: "https://ugc.production.linktr.ee/bfbca0fd-fcf7-4e30-84ab-f3b5ad5f4d32_unnamed-removebg-preview.png",
  // },
  {
    title: "Google Scholar",
    description: "View my research work and papers",
    href: "https://scholar.google.com/citations?hl=en&user=PdCiWXkAAAAJ",
    icon: GraduationCap,
  },
  {
    title: "Resume",
    description: "View & download my latest resume",
    href: "https://drive.google.com/file/d/1kMCDJeQCPZKqrgxC2rT1F4k0EykPR2-J/view",
    iconUrl: "https://ugc.production.linktr.ee/4c06f002-d396-4ce6-a082-39fd1ec50e7e_image.png",
  },
]

const socialLinks: SocialItem[] = [
  {
    href: "https://api.whatsapp.com/send?phone=917439589152",
    ariaLabel: "WhatsApp",
    iconPath:
      "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.435-9.884 9.888-9.884a9.8 9.8 0 0 1 6.988 2.899 9.82 9.82 0 0 1 2.891 6.992c-.002 5.45-4.436 9.884-9.884 9.884m8.412-18.297A11.82 11.82 0 0 0 12.003 0C5.45 0 .105 5.335.1 11.892a11.86 11.86 0 0 0 1.587 5.945L.058 24l6.305-1.654a11.9 11.9 0 0 0 5.684 1.448h.005c6.554 0 11.89-5.335 11.892-11.893a11.82 11.82 0 0 0-3.48-8.413Z",
  },
  {
    href: "https://x.com/CSnippets62428",
    ariaLabel: "X",
    iconPath:
      "M14.234 10.162L22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299l-.929-1.329L3.076 1.56h3.182l5.965 8.532l.929 1.329l7.754 11.09h-3.182z",
  },
  {
    href: "https://www.instagram.com/code_snippets5",
    ariaLabel: "Instagram",
    iconPath:
      "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    href: "mailto:codesnippets45@gmail.com",
    ariaLabel: "Gmail",
    iconPath:
      "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",
  },
]

// Profile Card Component
const ProfileCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center gap-4 lg:gap-5"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="relative"
      >
        <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-black bg-[#FFF5DB] shadow-[2px_5px_0px_#000000] lg:h-32 lg:w-32">
          <Image
            src="/avatar.jpeg"
            alt="Bikram Mondal"
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>
      </motion.div>

      <div className="text-center">
        <h1 className="mb-2 text-4xl font-black text-[#111827] lg:mb-3 lg:text-5xl">
          Bikram Mondal
        </h1>
        <p className="mb-2 text-base font-medium text-[#111827] lg:mb-3 lg:text-lg">
          <b>Full Stack Web Developer • AIML Engineer • Open Source Contributor</b>
        </p>
        <p className="mx-auto max-w-[540px] text-sm font-normal text-[#111827]/80 lg:max-w-[620px] lg:text-base">
          I love solving problems and building things through code. Programming isn&apos;t just my profession, it&apos;s my passion.
        </p>
      </div>
    </motion.div>
  )
}

// Social Icons Component
const SocialIcons = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="flex items-center justify-center gap-3 lg:gap-4"
    >
      {socialLinks.map((social, index) => (
        <motion.a
          key={index}
          href={social.href}
          aria-label={social.ariaLabel}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -4, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex h-12 w-12 items-center justify-center rounded-full border-3 border-black bg-[#FF8A00] shadow-[4px_4px_0px_#000000] transition-all hover:shadow-[6px_6px_0px_#000000] lg:h-14 lg:w-14"
          style={{
            backgroundColor: "#FF8A00",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-5 w-5 text-[#111827] lg:h-6 lg:w-6"
          >
            <path d={social.iconPath} />
          </svg>
        </motion.a>
      ))}
    </motion.div>
  )
}

// Link Card Component
interface LinkCardProps {
  item: LinkItem
  index: number
}

const LinkCard = ({ item, index }: LinkCardProps) => {
  const shouldEnlargeLogo = item.title !== "GitHub"
  const Icon = item.icon

  return (
    <motion.a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="block w-full cursor-pointer rounded-2xl border-4 border-black bg-[#FFF5DB] p-5 shadow-[6px_6px_0px_#000000] transition-all hover:shadow-[8px_8px_0px_#000000] lg:p-6"
      style={{ backgroundColor: "#FFF5DB" }}
    >
      <div className="flex items-center gap-4 lg:gap-5">
        <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border-3 border-black bg-[#FF8A00] p-2.5 shadow-[3px_3px_0px_#000000] lg:h-14 lg:w-14 lg:p-3">
          {Icon ? (
            <Icon aria-hidden="true" className="h-full w-full text-[#111827]" strokeWidth={2.25} />
          ) : item.logoText ? (
            <span
              aria-hidden="true"
              className={`font-black leading-none text-[#111827] ${item.title === "LinkedIn" ? "text-[1.7rem] lg:text-[1.95rem]" : "text-xl lg:text-2xl"
                }`}
            >
              {item.logoText}
            </span>
          ) : (
            <span className="relative h-full w-full" aria-hidden="true">
              <Image
                src={item.iconUrl ?? ""}
                alt=""
                fill
                sizes="(min-width: 1024px) 28px, 24px"
                className={`object-contain brightness-0 ${shouldEnlargeLogo ? "scale-125" : ""
                  }`}
              />
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="mb-1 text-lg font-bold text-[#111827] lg:text-xl">
            {item.title}
          </h3>
          {item.description && (
            <p className="line-clamp-1 text-sm font-normal text-[#111827]/70 lg:text-base">
              {item.description}
            </p>
          )}
        </div>

        <ExternalLink className="h-5 w-5 flex-shrink-0 text-[#111827]/50 lg:h-6 lg:w-6" />
      </div>
    </motion.a>
  )
}

// Footer Component
const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="-mt-2 pb-3 text-center"
    >
      <p className="text-center text-sm font-medium text-[#111827]/60 lg:text-base">
        © 2026 Bikram Mondal. All rights reserved.
      </p>
    </motion.footer>
  )
}

// QR Code Component
const LinkTreeQrCode = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="origin-bottom-left rounded-2xl border-4 border-dotted border-[#111827] bg-[#FFF5DB] p-2"
    >
      <Image
        src="/bikram_linktree_qr.png"
        alt="QR code for Bikram Mondal LinkTree"
        width={224}
        height={224}
        className="h-48 w-48 rounded-xl lg:h-52 lg:w-52"
      />
    </motion.div>
  )
}

// Main Component
const MyLinkTree = () => {
  return (
    <div className="relative min-h-screen bg-[#FDF3B1] px-4 py-8 sm:py-10 lg:py-12">
      <div className="absolute bottom-24 left-[clamp(2.5rem,calc(50%_-_680px),5rem)] hidden lg:block">
        <LinkTreeQrCode />
      </div>

      <div className="mx-auto flex w-full max-w-[500px] flex-col gap-6 lg:max-w-[580px] lg:gap-7">
        <ProfileCard />
        <SocialIcons />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-4 lg:space-y-5"
        >
          {linksData.map((item, index) => (
            <LinkCard key={index} item={item} index={index} />
          ))}
        </motion.div>

        <Footer />
      </div>
    </div>
  )
}

export default MyLinkTree
