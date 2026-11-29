import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export type Contact = {
  label: string;
  url: string;
  icon: IconType;
};

export const contacts: Contact[] = [
  { label: "GitHub", url: "https://github.com/tajima2019", icon: FaGithub },
  { label: "X", url: "https://example.com", icon: FaXTwitter },
  { label: "LinkedIn", url: "https://example.com", icon: FaLinkedin },
  { label: "メール", url: "mailto:example@gmail.com", icon: FaEnvelope },
];
