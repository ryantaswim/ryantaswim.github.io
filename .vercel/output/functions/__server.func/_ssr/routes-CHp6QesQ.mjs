import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as works } from "./router-DHiThGvN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CHp6QesQ.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-4xl leading-tight md:text-5xl",
				children: "Past works"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-md text-base leading-6 text-muted",
				children: "Publishing, universities, health, and brand. Open a thumbnail."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2",
				children: works.map((work, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/works/$slug",
					params: { slug: work.slug },
					className: "group block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: work.images[0].src,
							alt: "",
							width: 1400,
							height: 788,
							className: "aspect-video w-full border border-line object-cover object-top transition-opacity duration-200 group-hover:opacity-80"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-baseline justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-serif text-2xl leading-tight group-hover:text-accent",
								children: work.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 text-sm text-muted",
								children: String(index + 1).padStart(2, "0")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm leading-6 text-muted",
							children: [
								work.client,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2",
									children: "·"
								}),
								work.year
							]
						})
					]
				}) }, work.slug))
			})
		]
	});
}
//#endregion
export { Home as component };
