import { config } from "@/data/config";

const links = [
  { label: "GitHub", href: config.social.github },
  { label: "LinkedIn", href: config.social.linkedin },
];

export default function SocialMediaButtons() {
  return (
    <div>
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
          {link.label}
        </a>
      ))}
    </div>
  );
}
