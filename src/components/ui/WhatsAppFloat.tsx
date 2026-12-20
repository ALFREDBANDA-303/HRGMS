"use client";

import { MessageCircle } from "lucide-react";

type Props = {
  href?: string;
  label?: string;
};

export function WhatsAppFloat({
  href = "https://wa.me/265883640508?text=Hello%20Kweza%20Digital%20Solutions%2C%20I%20need%20assistance%20with%20HRGMS.",
  label = "Chat on WhatsApp",
}: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg hover:bg-[#1fb85a] transition-colors animate-float-soft"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="text-sm font-medium">{label}</span>
    </a>
  );
}
