import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/SkipForward.ts
const SkipForward = (props = {}) => {
	const { polygon, line } = van.tags(svgNamespace);
	return FeatherIcon(props, polygon({ points: "5 4 15 12 5 20 5 4" }), line({
		x1: "19",
		y1: "5",
		x2: "19",
		y2: "19"
	}));
};
export { SkipForward };

//# sourceMappingURL=SkipForward.js.map