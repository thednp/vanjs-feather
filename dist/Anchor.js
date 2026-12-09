import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Anchor.ts
const Anchor = (props = {}) => {
	const { circle, line, path } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "5",
		r: "3"
	}), line({
		x1: "12",
		y1: "22",
		x2: "12",
		y2: "8"
	}), path({ d: "M5 12H2a10 10 0 0 0 20 0h-3" }));
};
export { Anchor };

//# sourceMappingURL=Anchor.js.map