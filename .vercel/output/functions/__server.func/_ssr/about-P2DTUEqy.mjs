import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as education, o as profile, r as certificates, s as skillGroups } from "./router-DHiThGvN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-P2DTUEqy.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: profile.place
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-serif text-4xl leading-tight md:text-5xl",
				children: profile.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 font-serif text-xl italic text-ink",
				children: profile.motto
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 max-w-2xl space-y-4 text-base leading-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I am a graphic designer and digital marketer. The work sits in three places I keep returning to: book publishing, healthcare, and education. I design for a person who is trying to decide something — which book, which clinic, which course — and I would rather the page be clear than clever." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "At Patriots Publishing I led book design, including a National Book Award jacket. At Perdana University I redesigned the website, the brand system, and the campaigns that fill a classroom. Between those, I have been the only designer for a group of clinics, a volunteer for an animal food bank in England, and the person explaining air-conditioner repair in a Facebook post." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: "English, C1. Malay, native. I am also on the APEL.A pathway toward an MBA at Perdana University."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-14 border-t border-line pt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl",
					children: "What I use"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "mt-6 grid gap-6 sm:grid-cols-2",
					children: skillGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-accent",
						children: group.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-2 max-w-md text-base leading-6",
						children: group.items
					})] }, group.label))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-14 border-t border-line pt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-3xl",
						children: "Education"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 max-w-2xl space-y-4",
						children: education.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-xl",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-6 text-muted",
							children: item.detail
						})] }, item.title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 max-w-2xl space-y-2 text-sm leading-6 text-muted",
						children: certificates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
					})
				]
			})
		]
	});
}
//#endregion
export { About as component };
