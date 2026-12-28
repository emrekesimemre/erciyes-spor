import { MessageCircle, Phone } from "lucide-react";
import { club } from "@/data/site";

export function CallLink({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return <a onClick={onClick} href={club.tel} className={`action call ${className}`}><Phone aria-hidden size={18} />Hemen Ara</a>;
}

export function ChatLink({ href = club.whatsapp, label = "WhatsApp", className = "" }: { href?: string; label?: string; className?: string }) {
  return (
    <a href={href} className={`action chat ${className}`} target="_blank" rel="noopener noreferrer">
      <MessageCircle aria-hidden size={20} />{label}
    </a>
  );
}
