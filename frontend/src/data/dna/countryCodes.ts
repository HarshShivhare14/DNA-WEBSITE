export interface Country {
  name: string;
  code: string;
  iso: string;
  flagEmoji: string;
}

export const COUNTRIES: Country[] = [
  { name: "India", code: "+91", iso: "in", flagEmoji: "🇮🇳" },
  { name: "United Arab Emirates", code: "+971", iso: "ae", flagEmoji: "🇦🇪" },
  { name: "United Kingdom", code: "+44", iso: "gb", flagEmoji: "🇬🇧" },
  { name: "United States", code: "+1", iso: "us", flagEmoji: "🇺🇸" },
  { name: "Singapore", code: "+65", iso: "sg", flagEmoji: "🇸🇬" },
  { name: "Australia", code: "+61", iso: "au", flagEmoji: "🇦🇺" },
  { name: "Canada", code: "+1", iso: "ca", flagEmoji: "🇨🇦" },
  { name: "Germany", code: "+49", iso: "de", flagEmoji: "🇩🇪" },
  { name: "France", code: "+33", iso: "fr", flagEmoji: "🇫🇷" },
  { name: "Saudi Arabia", code: "+966", iso: "sa", flagEmoji: "🇸🇦" },
  { name: "Qatar", code: "+974", iso: "qa", flagEmoji: "🇶🇦" },
  { name: "Oman", code: "+968", iso: "om", flagEmoji: "🇴🇲" },
  { name: "Kuwait", code: "+965", iso: "kw", flagEmoji: "🇰🇼" },
  { name: "Bahrain", code: "+973", iso: "bh", flagEmoji: "🇧🇭" },
  { name: "Malaysia", code: "+60", iso: "my", flagEmoji: "🇲🇾" },
  { name: "Japan", code: "+81", iso: "jp", flagEmoji: "🇯🇵" },
  { name: "Nepal", code: "+977", iso: "np", flagEmoji: "🇳🇵" },
  { name: "Bangladesh", code: "+880", iso: "bd", flagEmoji: "🇧🇩" },
  { name: "Sri Lanka", code: "+94", iso: "lk", flagEmoji: "🇱🇰" },
];

export const DEFAULT_COUNTRY: Country = COUNTRIES[0];
