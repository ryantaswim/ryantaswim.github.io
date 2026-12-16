export type WorkImage = {
  src: string;
  alt: string;
  caption: string;
};

export type WorkSection = {
  heading: string;
  paragraphs: string[];
};

export type Work = {
  slug: string;
  title: string;
  year: string;
  client: string;
  role: string;
  place: string;
  summary: string;
  images: WorkImage[];
  sections: WorkSection[];
};

export const works: Work[] = [
  {
    slug: "perdana-university-website",
    title: "Perdana University website",
    year: "2025",
    client: "Perdana University",
    role: "Web design and information architecture",
    place: "Kuala Lumpur",
    summary:
      "The university site had become a place where a student could get lost before they ever found a programme. I redesigned it so the path from “what can I study” to “how do I apply” is the structure of the page, not a scavenger hunt.",
    images: [
      {
        src: "/works/perdana-web-1.jpg",
        alt: "Homepage and interior pages of the Perdana University website, shown as a set of screens.",
        caption: "The redesigned site: homepage, faculties, campus life, and the pages a visitor actually needs.",
      },
      {
        src: "/works/perdana-web-2.jpg",
        alt: "A spread of Perdana University web pages covering admission, programmes, research, and student life.",
        caption: "Admission, APEL.A, research, alumni, and programme pages, all on one visual system.",
      },
      {
        src: "/works/perdana-web-3.jpg",
        alt: "A Figma prototype map linking the Perdana University website screens.",
        caption: "The Figma map. Every arrow is a decision a prospective student might make.",
      },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Academic programmes, entry routes, and faculty pages had piled up without a shared order. A parent comparing a foundation year with a bachelor’s degree had to already know the university’s internal names.",
          "I sat with the content, then rebuilt the information architecture around the questions people arrive with: which faculty, which programme, what it costs in time, and what to do next.",
        ],
      },
      {
        heading: "How it was made",
        paragraphs: [
          "I prototyped the journeys in Figma before the pages were treated as finished pictures. The visual system stays inside the university blue, with large photographs and short blocks of type, so a complicated institution reads calmly.",
          "Nothing went out until programme titles, codes, accreditation numbers, leadership names, and logo use were checked with the Registrar’s Office, Corporate Communications, and the faculties. A clear page that states the wrong fact is worse than a plain one.",
        ],
      },
    ],
  },
  {
    slug: "perdana-identity",
    title: "Perdana University identity",
    year: "2025",
    client: "Perdana University",
    role: "Brand guidelines, print, and events",
    place: "Kuala Lumpur",
    summary:
      "A website is only one surface. The same year I built the things people hold, stand next to, and photograph: open-day posts, programme brochures, a fair booth, and a written brand system so the next person does not invent a new logo.",
    images: [
      {
        src: "/works/perdana-identity.jpg",
        alt: "A board of Perdana University work: social posts, booth, brochures, brand guidelines, conference logo, and a highway billboard.",
        caption: "Social posts, booth kit, brochures, the 2025 brand guidelines, the PUIC conference mark, and outdoor.",
      },
    ],
    sections: [
      {
        heading: "One university, many hands",
        paragraphs: [
          "Open days, scholarship events, and faculties were each producing their own layouts. The brand guidelines fix colour, logo use, and a colour for each faculty, so a psychology brochure and a business diploma still belong together.",
          "The booth kit — rollout banner, backdrop, and counter — uses that same system. A fair hall is loud. The stand had to be readable from a few metres and still look like the website a visitor would open that night.",
        ],
      },
      {
        heading: "The conference mark",
        paragraphs: [
          "For the Perdana University International Conference 2025 I drew a separate mark, PUIC, that sits beside the university logo rather than replacing it. It is an event, not a new institution.",
          "I also designed the slides and backdrops for the Bin Zayed scholarship addresses, including sessions with the Vice-Chancellor. Event design here is mostly restraint: the speaker’s name large, the university quiet, the date impossible to miss.",
        ],
      },
    ],
  },
  {
    slug: "semantan-billboard",
    title: "Billboard near MRT Semantan",
    year: "2024–2026",
    client: "Perdana University",
    role: "Out-of-home design",
    place: "Kuala Lumpur",
    summary:
      "A double-sided board beside MRT Semantan faces one of the busiest commuter runs in the city. People do not study it. They glance, from a train or a car, and either catch a phone number or they don’t.",
    images: [
      {
        src: "/works/semantan.jpg",
        alt: "Two photographs of Perdana University billboards mounted beside the MRT Semantan line.",
        caption: "Both faces of the large-format board, in place under the rail line.",
      },
    ],
    sections: [
      {
        heading: "Designed for a moving eye",
        paragraphs: [
          "One face leads with the earth and the line “Change Begins With You,” set in Malay and English. The other uses three students — a graduate, a woman in a headscarf, a clinician — and “Amplify the Best in You.”",
          "The logo, the URL, and the phone numbers are large on purpose. At that size and speed, a clever layout loses. A clear one gets remembered at the next station.",
        ],
      },
      {
        heading: "Beyond Kuala Lumpur",
        paragraphs: [
          "The same out-of-home work travelled. I designed digital boards across Klang Valley, Terengganu, Kelantan, and Pahang, including Jawi-language versions checked against Dewan Bahasa dan Pustaka guidelines.",
          "Jawi is not a font swap. Line length, reading direction, and the balance with the Latin line all change. The boards had to stay official and still be the same campaign.",
        ],
      },
    ],
  },
  {
    slug: "dunia-tanpa-tembok",
    title: "Dunia Tanpa Tembok",
    year: "2019",
    client: "Patriots Publishing",
    role: "Book cover design",
    place: "Kuala Lumpur",
    summary:
      "I designed the Dunia Tanpa Tembok series by Ayman Rashdan Wong. Volume II won the National Book Award 2019, in the popular general book category for politics. The cover had to carry a serious argument and still be found on a crowded shelf.",
    images: [
      {
        src: "/works/dunia-1.jpg",
        alt: "Three book covers from the Dunia Tanpa Tembok series, with photographs of the books in readers’ hands.",
        caption: "The three volumes. The series mark stays; the picture of power changes.",
      },
      {
        src: "/works/dunia-2.jpg",
        alt: "National Book Award 2019 announcement for Dunia Tanpa Tembok II, with the cover and a ceremony photograph.",
        caption: "Anugerah Buku Negara 2019. The award is the author’s. The jacket had to be worthy of being held up on that stage.",
      },
    ],
    sections: [
      {
        heading: "A series, not three posters",
        paragraphs: [
          "Each volume is about a world with fewer walls and more concentrated power. The covers use a shared emblem, gold type, and a collage — a globe, the Statue of Liberty, flags, faces — so a reader can see they belong together without the second book copying the first.",
          "Volume II is the one that travelled furthest. At the ceremony in Kuala Lumpur the cover was on the screen behind the author. That is a practical test: it has to read from the back of a hall, not only in a designer’s file.",
        ],
      },
      {
        heading: "Through to print",
        paragraphs: [
          "At Patriots I also took files to the printer: bleed, trim, colour profile, paper, binding, and proofs until the printed red matched the red we had argued about.",
          "Other titles from the same desk went further than the shop. Tasjil Anis Salatin was later archived by Arkib Negara. Malaya 1941 was shown at the Frankfurt Book Fair as part of a rights deal with Sanzini Books in South Korea.",
        ],
      },
    ],
  },
  {
    slug: "adikuasa",
    title: "Adikuasa: Merebut Orde Dunia",
    year: "Cover",
    client: "Patriots Publishing",
    role: "Book jacket design",
    place: "Kuala Lumpur",
    summary:
      "Another book by Ayman Rashdan Wong, this time on how powers rise, hold the world, and lose it. The jacket had to suggest that argument in one picture, then survive the edit from my concept to the copy on a Popular shelf.",
    images: [
      {
        src: "/works/adikuasa.jpg",
        alt: "Concept jacket for Adikuasa beside a photograph of the published book held in a bookshop.",
        caption: "Left, the full wrap I proposed. Right, the approved cover in the shop, priced at RM35.",
      },
    ],
    sections: [
      {
        heading: "Concept",
        paragraphs: [
          "The first wrap put the Shard, Big Ben, and the Statue of Liberty in one sky, with a short essay on the back and the Patriots mark at the foot. The cities are a shorthand: whoever holds the capital, for a while, thinks the order is permanent.",
          "The back cover carries the argument in Malay, from Rome to the present, so the book explains itself if someone turns it over. A jacket that only works from the front fails in a shop.",
        ],
      },
      {
        heading: "What reached the shelf",
        paragraphs: [
          "The published cover keeps the title lockup and shifts the picture toward the American flag and a jet over a crowd. The metaphor tightened. I would rather a cover change in the edit and sell than stay precious in a folder.",
          "Seeing it in a real rack, next to other Popular promotions, is the review that matters. The type still holds. The hand still finds the title.",
        ],
      },
    ],
  },
  {
    slug: "my-way-of-parenting",
    title: "My Way of Parenting",
    year: "2022",
    client: "Tertib Publishing",
    role: "Packaging redesign",
    place: "Petaling Jaya",
    summary:
      "Dato’ Dr. Sheikh Muszaphar Shukor, Malaysia’s first astronaut, asked for a new box for the flashcard edition of My Way of Parenting. The 2017 box was doing too many jobs at once. He wanted it modern, spare, and still his.",
    images: [
      {
        src: "/works/parenting.jpg",
        alt: "Old and new packaging for My Way of Parenting flashcards, shown beside a portrait of Dr. Sheikh Muszaphar Shukor.",
        caption: "The 2017 box, below left. The 2022 box in the centre. He approved it for production.",
      },
    ],
    sections: [
      {
        heading: "What was wrong with the old box",
        paragraphs: [
          "The earlier package stacked badges, a busy photograph, small icons, and several type styles. Nothing had room to be seen. On a shelf it read as a craft project, not as a book by a public figure.",
          "I took out everything that was not earning its place. White space is the main material. One photograph of a family reading, a red band, his signature, and a short row of icons so a parent can see the themes before opening the box.",
        ],
      },
      {
        heading: "Authority without costume",
        paragraphs: [
          "His name is the reason many people pick the box up. It did not need a rocket, or a wall of medals, to prove who he is. The signature and a small, exact credit line do that.",
          "After the redesign he said he was amazed, and cleared it for the final stage. That is the whole brief: a public figure’s authority, and a package a tired parent will still want to hold.",
        ],
      },
    ],
  },
  {
    slug: "sheikh-muszaphar",
    title: "Campaign for Dr. Sheikh Muszaphar",
    year: "2021",
    client: "Tertib Publishing",
    role: "Promotional design",
    place: "Selangor",
    summary:
      "Around the books I also designed the notices that get people to a table. Pesta Buku Selangor 2021 was the centre: signing sessions, a paused fair day, and a discount, each as its own small poster.",
    images: [
      {
        src: "/works/sheikh.jpg",
        alt: "Six promotional designs for Dr. Sheikh Muszaphar Shukor’s books and a Selangor book-fair signing.",
        caption: "Portrait, signing session, a “buy online” notice, a product explainer, and two fair posters.",
      },
    ],
    sections: [
      {
        heading: "One message each",
        paragraphs: [
          "A signing poster has three facts: who, where, when. Booth P21, 5 December, 1pm. The books are shown, not described. People walking a fair do not read a paragraph.",
          "When the fair paused for a day I made a plain notice: don’t worry, the books are still on the website, Shopee, and Lazada, and the doors open again on 9 December. Calm type, no false urgency.",
        ],
      },
      {
        heading: "The books themselves",
        paragraphs: [
          "The 49th Rule needed a different kind of image: arrows pointing at what the edition actually contains, full colour, and photographs from his younger years that had not been published. It is a product note, not a mood.",
          "The children’s title, The Twins’ Space Mission, gets a softer frame and a clear 10% mark. Same author, different reader, different voice. Mixing those voices is how a publisher starts to look careless.",
        ],
      },
    ],
  },
  {
    slug: "seo-young-hae",
    title: "Seo Young-Hae",
    year: "2020",
    client: "Patriots Publishing",
    role: "Cover for a translated edition",
    place: "Kuala Lumpur",
    summary:
      "Dr. Jung Sang-Cheon’s book on the independence activist Seo Young-Hae was first published in Korea by Sanzini in 2019. Patriots needed a Malay edition in 2020. Same person, same story, a different shelf.",
    images: [
      {
        src: "/works/seo.jpg",
        alt: "Korean original cover, the Malay edition of Seo Young-Hae, and a portrait of the author Dr. Jung Sang-Cheon.",
        caption: "The Korean cover, the Malay jacket, and the author.",
      },
    ],
    sections: [
      {
        heading: "What I kept",
        paragraphs: [
          "The Korean jacket is a quiet painted portrait on a pale ground, with the title in Hangul. I kept the face. Changing the man would have made it a different book.",
          "The Malay edition is darker and more cinematic, so the Latin title can sit large: Seo Young-Hae, Pejuang Kemerdekaan di Paris. The spine carries the Patriots mark. It had to be recognisable as their list, not as a photocopy of the Korean design.",
        ],
      },
      {
        heading: "Why the tone shifted",
        paragraphs: [
          "A translation is allowed to dress for its own market. Malaysian readers meeting this story for the first time needed a cover that signalled history and seriousness without requiring them to already know the activist’s name.",
          "The portrait of Dr. Jung, in the same spread, is a reminder of whose scholarship the jacket is serving. The cover is not the book. It is the invitation to the book.",
        ],
      },
    ],
  },
  {
    slug: "pets-in-need-herts",
    title: "Pets In Need Herts",
    year: "2022",
    client: "Pets In Need Herts",
    role: "Identity and fundraising design",
    place: "Hertfordshire, England",
    summary:
      "A volunteer animal food bank. People arrive worried about a pet they cannot afford to feed. The design had one job: show where help is, how to give, and that the place is real.",
    images: [
      {
        src: "/works/pets.jpg",
        alt: "Posters, a UK food-bank map, a logo, and a roll-up banner for Pets In Need Herts, next to stacked pet-food tins.",
        caption: "Identity, a map of pet food banks, the recommend card, and the banner in the storeroom.",
      },
    ],
    sections: [
      {
        heading: "Plain on purpose",
        paragraphs: [
          "I drew a simple mark — a dog, a cat, a rabbit, a bird — and used it on posters, flyers, and a roll-up. The illustration is friendly without turning hunger into a cartoon joke.",
          "The posters list the practical things: donate, volunteer, the phone number, the website, and the QR codes. Graeme Hall’s name appears because his audience already trusts him. Borrowed trust should be used carefully, and labelled.",
        ],
      },
      {
        heading: "A map people can use",
        paragraphs: [
          "The food-bank map marks pet food banks across the UK, not only Hertfordshire, and numbers them. A family in another county should be able to find the nearest door without calling around.",
          "I was a volunteer, from May 2022 to February 2023. The banner in the photograph stands in front of the actual tins. That is the right background for this kind of work.",
        ],
      },
    ],
  },
  {
    slug: "freskool",
    title: "Freskool",
    year: "2021",
    client: "Camar Tanjung",
    role: "Brand, content, and search",
    place: "Seri Manjung, Perak",
    summary:
      "Freskool services air-conditioners. I was the designer, the social manager, and the SEO person, from January to August 2021. The brand only works if a technician would still recognise the job in the picture.",
    images: [
      {
        src: "/works/freskool.jpg",
        alt: "A grid of Freskool designs: social posts, a van, a brochure, and a twelve-step air-conditioner service guide.",
        caption: "Posts, the van, a brochure, and a service guide drawn from the workshop.",
      },
    ],
    sections: [
      {
        heading: "Learn the job, then draw it",
        paragraphs: [
          "I worked beside the technicians until I could explain a service without hiding behind jargon. The numbered guide — cover off, filter, coil, amp draw, gas pressure — is that knowledge, drawn so a customer can see what they are paying for.",
          "The social posts stay in one blue, the blue of the van already on the road in Manjung. A new identity that ignores the vehicle people already know is just decoration.",
        ],
      },
      {
        heading: "Search",
        paragraphs: [
          "I used Google Analytics and Trends to see which problems people were actually typing. Organic traffic grew, and the site held a top-five place on Google for the searches we were chasing.",
          "The copy is in the language of the town. “Kami sedia membantu” does more, here, than a slogan about comfort and lifestyle.",
        ],
      },
    ],
  },
  {
    slug: "national-ems-academy",
    title: "Pathway into emergency medicine",
    year: "Infographic",
    client: "National EMS Academy",
    role: "Infographic design",
    place: "United States",
    summary:
      "National EMS Academy, an Acadian company, needed one picture of how a student becomes an emergency medic. I drew it as a road, because the decision is a sequence, not a list of courses.",
    images: [
      {
        src: "/works/ems.jpg",
        alt: "Infographic titled Pathway to a Rewarding Career in Emergency Medicine, showing a road from high school to EMT careers.",
        caption: "High school years, EMT school, then the jobs the road opens onto.",
      },
    ],
    sections: [
      {
        heading: "A path you can trace with a finger",
        paragraphs: [
          "Freshman, sophomore, junior, senior: each year has one or two concrete moves, from joining an explorers post to taking an EMT course. After school, the road bends into a short EMT programme, then into the work — technician, paramedic, and what can follow.",
          "If a teenager can put a finger on “I am here” and see the next box, the infographic has done its job. A legend they have to decode has not.",
        ],
      },
      {
        heading: "Colour as a year, not as decoration",
        paragraphs: [
          "Each school year has its own colour, and the career end of the road shifts to the academy’s navy and gold. The palette is a timeline. It is not there to make a medical subject look cheerful.",
          "The academy mark sits once, large enough to be the publisher of the information and small enough not to compete with the road.",
        ],
      },
    ],
  },
  {
    slug: "aida",
    title: "Anatomy of an ad",
    year: "Study",
    client: "Personal study",
    role: "Campaign structure",
    place: "Kuala Lumpur",
    summary:
      "A working diagram of the AIDA formula — Attention, Interest, Desire, Action — drawn over one vertical car ad. I use this shape when I build performance creative. It is a tool, not a poster for its own sake.",
    images: [
      {
        src: "/works/aida.jpg",
        alt: "A diagram breaking a vertical car advertisement into Attention, Interest, Desire, and Action.",
        caption: "One film, four jobs. The phases are labelled as cognitive, affective, and behavioural.",
      },
    ],
    sections: [
      {
        heading: "What each second is for",
        paragraphs: [
          "The opening has about three seconds and a thumbnail. That is Attention: a hook, nothing else. Interest is the product itself, shown so a person learns something. Desire is the reason to want it, including the offer. Action is a specific next step, with a place to go.",
          "I generated the specimen with AI and then annotated it by hand, including a PAS line for the copy. The point of the board is the sequence. A beautiful frame that does not know its job is an expensive pause.",
        ],
      },
      {
        heading: "Where I have used the idea",
        paragraphs: [
          "At Perdana University I ran Meta and Google campaigns across audience segments and read the numbers back into the next round of creative. Qualified leads rose by up to 60%. The diagram is not that campaign. It is the habit behind it.",
          "The same habit sits under the clinic ads at An Nusrah: one audience, one offer, one next step. When a post tries to be all four phases at once, it usually becomes none of them.",
        ],
      },
    ],
  },
  {
    slug: "mysa",
    title: "Malaysian Space Agency, a concept",
    year: "Concept",
    client: "Self-initiated study",
    role: "Identity concept",
    place: "Kuala Lumpur",
    summary:
      "In February 2019 the Cabinet formed the Malaysian Space Agency by merging ANGKASA and the Malaysian Remote Sensing Agency. I drew a concept for what a single mark could be. This is a study. It is not the official MYSA identity.",
    images: [
      {
        src: "/works/mysa-1.jpg",
        alt: "A proposed MYSA monogram in white on a deep blue field, with a red arc and a star.",
        caption: "The proposed mark. A ring, a launch trail, a star.",
      },
      {
        src: "/works/mysa-2.jpg",
        alt: "MYSA logo variations, colour swatches taken from the Malaysian flag, and a breakdown of the symbol.",
        caption: "Lockups, flag colours, and the parts: type, moon, trail, star, ring.",
      },
      {
        src: "/works/mysa-3.jpg",
        alt: "Mockups of the MYSA concept on flags, cards, and a launch tower.",
        caption: "How it would sit on a flag, a card, and a vehicle. Still a concept.",
      },
    ],
    sections: [
      {
        heading: "Two parents, one agency",
        paragraphs: [
          "ANGKASA’s mark was a red orbital swoosh. Remote sensing had a green scan. A merged agency should not look like both logos placed side by side, and it should not pretend the earlier institutions never existed.",
          "I set the letters in a wide custom face and broke a circle around them. The circle can be read as a moon or as a planetary ring. The red arc is a launch trail, taken from the red of the Jalur Gemilang. The star has four spikes, like a diffraction spike in a telescope.",
        ],
      },
      {
        heading: "A system, not a single drawing",
        paragraphs: [
          "The sheet shows the mark in colour and in black, with and without the full name, and the palette: white, flag red, a deep blue, and a small amount of gold. Blue is the field. Red is the only gesture. Gold is rare.",
          "The mockups — flags, cards, a tower — are there to test whether the mark still reads when it is small, sewn, or far away. A concept that only works at poster size is not an identity.",
        ],
      },
    ],
  },
];

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}

export function neighbors(slug: string) {
  const index = works.findIndex((work) => work.slug === slug);
  return {
    prev: index > 0 ? works[index - 1] : undefined,
    next: index >= 0 && index < works.length - 1 ? works[index + 1] : undefined,
  };
}
