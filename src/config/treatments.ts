import type { Treatment } from "@/types/clinic";

/**
 * Guides to common dental treatments.
 * `confirmed: false` keeps a page out of search engines and shows a "check with the clinic" notice.
 * A dentist at the clinic should review this copy before any entry is confirmed.
 */
export const treatments: Treatment[] = [
  {
    slug: "general-dentistry",
    name: "General dentistry",
    confirmed: false,
    summary: "Check-ups, cleaning and everyday care for teeth and gums.",
    overview: [
      "General dentistry covers the routine care most people need through their lives. It usually starts with an examination of the teeth, gums and mouth.",
      "Seeing a dentist before something hurts makes it more likely that a small problem is found while it is still simple to treat.",
    ],
    steps: [
      { title: "Conversation", text: "You describe any pain, sensitivity or worries, and share relevant health information with the dentist in person." },
      { title: "Examination", text: "The dentist looks at your teeth and gums, and may suggest an X-ray if something cannot be seen directly." },
      { title: "Plan", text: "You hear what was found, what can wait and what the options are before deciding anything." },
    ],
    questions: ["How often should I come in for a check-up?", "Is there anything I should change about how I clean my teeth?", "Which findings are urgent and which can wait?"],
    related: ["preventive-care", "restorative-dentistry", "root-canal-treatment"],
    image: "section",
    model: "anatomy",
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic dentistry",
    confirmed: false,
    summary: "Treatments that change the colour, shape or spacing of teeth.",
    overview: [
      "Cosmetic dentistry is an umbrella term for treatments chosen mainly for appearance. It can include bonding, veneers, reshaping and whitening.",
      "Teeth and gums need to be healthy first, so an examination normally comes before any cosmetic work.",
    ],
    steps: [
      { title: "What you would change", text: "Start with what bothers you, in your own words. Photographs can help." },
      { title: "What is possible", text: "The dentist explains which options suit your teeth, how long they tend to last and what upkeep they need." },
      { title: "Treatment", text: "Depending on the option, this may be one visit or several." },
    ],
    questions: ["How much natural tooth would be removed, if any?", "How long does this option usually last?", "What happens if I do nothing?"],
    related: ["teeth-whitening", "orthodontics", "restorative-dentistry"],
    image: "arch",
    model: "alignment",
  },
  {
    slug: "dental-implants",
    name: "Dental implants",
    confirmed: false,
    summary: "A fixed replacement for a missing tooth, anchored in the jaw.",
    overview: [
      "A dental implant is a small titanium post placed in the jawbone, where it acts as a replacement root. A connector and a crown are fitted on top.",
      "Implants do not suit everyone. Bone, gum health, smoking and some medical conditions all affect whether they are a sensible choice.",
    ],
    steps: [
      { title: "Assessment", text: "The dentist checks your gums and bone, usually with a scan, and discusses alternatives such as a bridge or denture." },
      { title: "Placement", text: "The implant is placed in the jaw, then left to heal. Healing commonly takes several months." },
      { title: "Crown", text: "Once the implant is stable, the connector and crown are attached." },
    ],
    questions: ["Am I a suitable candidate, and why?", "What are the alternatives for this gap?", "How long will the whole process take for me?"],
    related: ["restorative-dentistry", "cosmetic-dentistry", "general-dentistry"],
    image: "implant",
    model: "implant",
  },
  {
    slug: "orthodontics",
    name: "Orthodontics",
    confirmed: false,
    summary: "Gradually moving teeth into a better position.",
    overview: [
      "Orthodontic treatment uses gentle, steady pressure to move teeth. Braces and clear aligners are the best-known ways to do it.",
      "It can make teeth easier to clean and change how the bite meets. Retainers are normally needed afterwards to hold the result.",
    ],
    steps: [
      { title: "Records", text: "Photographs, X-rays and a scan or mould show where the teeth are now." },
      { title: "Movement", text: "Braces or aligners are fitted and adjusted over months, with regular reviews." },
      { title: "Retention", text: "A retainer keeps teeth from drifting back." },
    ],
    questions: ["Which type of brace suits my teeth?", "How often are the review visits?", "How long will I need to wear a retainer?"],
    related: ["cosmetic-dentistry", "preventive-care", "general-dentistry"],
    image: "arch",
    model: "alignment",
  },
  {
    slug: "root-canal-treatment",
    name: "Root canal treatment",
    confirmed: false,
    summary: "Treating infection inside a tooth so the tooth can stay.",
    overview: [
      "When the soft tissue inside a tooth becomes infected or badly inflamed, root canal treatment removes it, cleans the canals and seals them.",
      "It is done with local anaesthetic. The aim is to keep a tooth that might otherwise have to come out.",
    ],
    steps: [
      { title: "Diagnosis", text: "Tests and an X-ray help the dentist find out which tooth is affected and how badly." },
      { title: "Cleaning", text: "The area is numbed, then the inside of the tooth is cleaned and shaped." },
      { title: "Sealing", text: "The canals are filled and the tooth is restored, often with a crown." },
    ],
    questions: ["How likely is it that this tooth can be saved?", "Will I need a crown afterwards?", "How many visits should I expect?"],
    related: ["restorative-dentistry", "general-dentistry", "dental-implants"],
    image: "section",
    model: "anatomy",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth whitening",
    confirmed: false,
    summary: "Lightening the natural colour of teeth.",
    overview: [
      "Whitening uses a peroxide gel to lighten stains within the tooth. It works on natural teeth only, so fillings, crowns and veneers keep their colour.",
      "Temporary sensitivity is common. Results vary from person to person and fade over time.",
    ],
    steps: [
      { title: "Check", text: "The dentist looks for decay, gum problems and the cause of any staining." },
      { title: "Whitening", text: "The gel is applied at the clinic, or used at home in a made-to-measure tray." },
      { title: "Aftercare", text: "You get advice on sensitivity and on food and drink that stain." },
    ],
    questions: ["Is my type of staining likely to respond?", "What about my existing fillings or crowns?", "How do I manage sensitivity?"],
    related: ["cosmetic-dentistry", "preventive-care", "general-dentistry"],
    image: "glass",
  },
  {
    slug: "preventive-care",
    name: "Preventive care",
    confirmed: false,
    summary: "Small, regular steps that help avoid bigger treatment.",
    overview: [
      "Preventive care includes professional cleaning, fluoride, sealants for deep grooves in back teeth, and advice that fits your daily routine.",
      "Most tooth decay and gum disease is easier to prevent than to repair.",
    ],
    steps: [
      { title: "Risk", text: "Diet, dry mouth, past decay and gum health all help show what you need." },
      { title: "Protection", text: "Cleaning, fluoride or sealants may be suggested, depending on that risk." },
      { title: "Routine", text: "You leave with a short, realistic plan for home." },
    ],
    questions: ["What is my biggest risk at the moment?", "Would sealants help my child?", "Which brush and toothpaste would you choose for me?"],
    related: ["general-dentistry", "teeth-whitening", "restorative-dentistry"],
    image: "macro",
    model: "anatomy",
  },
  {
    slug: "restorative-dentistry",
    name: "Restorative dentistry",
    confirmed: false,
    summary: "Repairing damaged teeth with fillings, crowns and bridges.",
    overview: [
      "Restorative dentistry rebuilds teeth that are decayed, cracked or worn. A small cavity may need only a filling. A weakened tooth may need a crown over it.",
      "The right choice depends on how much healthy tooth is left and how hard that tooth has to work.",
    ],
    steps: [
      { title: "Remove damage", text: "Decay or broken material is cleared away under local anaesthetic." },
      { title: "Shape", text: "The remaining tooth is shaped to hold the filling or crown." },
      { title: "Restore", text: "The restoration is placed and adjusted so your bite feels natural." },
    ],
    questions: ["Is a filling enough, or does this need a crown?", "Which materials could be used, and how do they differ?", "How should I look after it?"],
    related: ["root-canal-treatment", "dental-implants", "cosmetic-dentistry"],
    image: "crown",
    model: "crown",
  },
];

export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug);
