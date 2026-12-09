import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Underline.ts
const Underline = (props = {}) => {
	const { path, line } = van.tags(svgNamespace);
	return FeatherIcon(props, path({ d: "M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" }), line({
		x1: "4",
		y1: "21",
		x2: "20",
		y2: "21"
	}));
};
export { Underline };

//# sourceMappingURL=Underline.js.map