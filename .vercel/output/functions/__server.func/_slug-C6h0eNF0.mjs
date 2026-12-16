import { S as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { c as neighbors, n as Route } from "./_ssr/router-DHiThGvN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-C6h0eNF0.js
var import_jsx_runtime = require_jsx_runtime();
function WorkFigure({ image }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: image.src,
		alt: image.alt,
		width: 1400,
		height: 788,
		className: "w-full border border-line"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
		className: "mt-3 text-sm leading-6 text-muted",
		children: image.caption
	})] });
}
function WorkPage() {
	const work = Route.useLoaderData();
	const { prev, next } = neighbors(work.slug);
	const [hero, ...rest] = work.images;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "text-sm text-muted underline decoration-line underline-offset-4 hover:text-ink",
				children: "Past works"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-5xl",
				children: work.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted",
				children: [
					work.year,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-2",
						children: "·"
					}),
					work.client,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-2",
						children: "·"
					}),
					work.role
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 max-w-2xl font-serif text-xl leading-snug",
				children: work.summary
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkFigure, { image: hero })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 max-w-2xl space-y-10",
				children: work.sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: section.heading
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 space-y-4 text-base leading-6",
					children: section.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph))
				})] }, section.heading))
			}),
			rest.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 space-y-10",
				children: rest.map((image) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkFigure, { image }, image.src))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-line pt-8 text-sm leading-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "Client"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: work.client })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "Role"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: work.role })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "Year"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: work.year })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "Place"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: work.place })] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2",
				"aria-label": "More work",
				children: [prev ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/works/$slug",
					params: { slug: prev.slug },
					className: "group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: "Previous"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block font-serif text-xl group-hover:text-accent",
						children: prev.title
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/works/$slug",
					params: { slug: next.slug },
					className: "group sm:text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: "Next"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block font-serif text-xl group-hover:text-accent",
						children: next.title
					})]
				}) : null]
			})
		]
	});
}
//#endregion
export { WorkPage as component };
