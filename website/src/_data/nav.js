/* Single source of truth for site navigation.
 *
 * The site has four top-level destinations:
 *
 *   Home (the PO-33 product) · Wiki · Memos · Forum
 *
 * Everything about the product itself lives one level below Home:
 * Hardware, Workflow, Docs, Design, Reader, Download. The navbar
 * renders the dropdown from `primary[0].children`, the home page
 * renders the "explore" grid from `product`, and the footer renders
 * all groups — so adding or renaming a section is a one-file change.
 *
 * Wiki, Memos, and Forum are deliberate links out of this Eleventy
 * site: they are served by a separate project and intentionally have
 * no template here. Do not "fix" them by adding pages.
 *
 * `match` lists URL prefixes used for active-state highlighting.
 * The special prefix "/" matches only the site root (see the
 * `navActive` filter in .eleventy.js).
 */

const product = [
  {
    label: "Hardware",
    href: "/hardware/",
    match: ["/hardware/"],
    icon: "🔌",
    desc: "BOM, wiring, pinout",
    blurb:
      "Bill of materials, the full pinout, and the reference board the " +
      "firmware is tested on.",
  },
  {
    label: "Workflow",
    href: "/workflow/",
    match: ["/workflow/"],
    icon: "🎚️",
    desc: "Record → sequence → perform",
    blurb:
      "From a blank board to your first beat: sampling, trimming, " +
      "sequencing, punch-in FX, and sync.",
  },
  {
    label: "Docs",
    href: "/docs/",
    match: ["/docs/"],
    icon: "📚",
    desc: "Build & shell reference",
    blurb:
      "Build from source, the UART shell reference, and the firmware " +
      "binary workflow.",
  },
  {
    label: "Design",
    href: "/design/",
    match: ["/design/"],
    icon: "📐",
    desc: "Feature map & scorecard",
    blurb:
      "The full design document: every feature mapped to code, " +
      "workflows, the honest scorecard, the FAQ, and the glossary.",
  },
  {
    label: "Reader",
    href: "/reader/",
    match: ["/reader/"],
    icon: "📖",
    desc: "Two long-form books",
    blurb:
      "The Maker's Companion and the PO-33 Musical Companion — " +
      "chapter by chapter, with a sidebar table of contents.",
  },
  {
    label: "Download",
    href: "/download/",
    match: ["/download/"],
    icon: "⚡",
    desc: "Flash or grab binaries",
    blurb:
      "One-click browser flashing, the raw binaries, and the source " +
      "repository.",
  },
];

const homeMatch = ["/"].concat(...product.map((p) => p.match));

module.exports = {
  primary: [
    {
      label: "Home",
      href: "/",
      match: homeMatch,
      childrenLabel: "PO-33 K.O!",
      children: product,
    },
    { label: "Wiki", href: "/wiki/", match: ["/wiki/"] },
    { label: "Memos", href: "/memos/", match: ["/memos/"] },
    { label: "Forum", href: "/forum/", match: ["/forum/"] },
  ],

  /* Rendered by the home page "explore" grid and the footer. */
  product,

  /* Community destinations — the other three top-level sections. */
  community: [
    {
      label: "Wiki",
      href: "/wiki/",
      icon: "📘",
      blurb: "The project knowledge base: design, controls, hardware, music.",
    },
    {
      label: "Memos",
      href: "/memos/",
      icon: "💬",
      blurb: "Back up, browse, and share the sketches you make on the device.",
    },
    {
      label: "Forum",
      href: "/forum/",
      icon: "🗣️",
      blurb: "Ask questions, report bugs, and show off your builds.",
    },
  ],

  /* External project links, rendered by the footer. */
  project: [
    { label: "Design document", href: "/design/" },
    { label: "Source code", href: "https://github.com/incurl/ravine.1une.cc", external: true },
    { label: "Powered by AMY", href: "https://github.com/shorepine/amy", external: true },
    { label: "ESP Web Tools", href: "https://esphome.github.io/esp-web-tools/", external: true },
  ],
};
