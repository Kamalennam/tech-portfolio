/**
 * Contact details and professional profiles.
 * Any field left as an empty string is hidden from the site.
 */
export const socialLinks = {
  github: "https://github.com/Kamalennam",
  linkedin: "https://www.linkedin.com/in/ennam-kamal-930a0a231",
  /** Professional email address. */
  email: "ennamkamal123@gmail.com",
  /**
   * Intentionally empty: the phone number is not shown on the public site.
   * Anything set here is rendered in the Contact section and ships in the
   * public JavaScript bundle, so only fill it in if you want it public.
   */
  phone: "",
  /** Public URL of this portfolio. Leave empty until the domain is known. */
  portfolio: "",
  /** Loom (or YouTube) URL of the self-introduction video. Enables the hero button. */
  loomIntroduction: "",
  /** Technical blog URL. */
  blog: "",
} as const;

export const resume = {
  /** File in /public. Set path to "" to hide every resume button. */
  path: "/Kamal_Ennam_Resume_.pdf",
  fileName: "Kamal_Ennam_Resume_.pdf",
} as const;
