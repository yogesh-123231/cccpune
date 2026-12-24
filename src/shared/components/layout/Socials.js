import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { site } from "@/shared/config/site";

const icons = { Facebook: FaFacebookF, Twitter: FaTwitter, LinkedIn: FaLinkedinIn, YouTube: FaYoutube };

export default function Socials({ className = "" }) {
  return (
    <ul className={`flex gap-5 ${className}`}>
      {site.socials.map(({ label, href }) => {
        const Icon = icons[label];
        return <li key={label}><a className="transition-colors touch:text-secondary" href={href} aria-label={label}><Icon /></a></li>;
      })}
    </ul>
  );
}
