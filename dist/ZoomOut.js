import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ZoomOut.ts
const ZoomOut = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "11",
		cy: "11",
		r: "8"
	}), line({
		x1: "21",
		y1: "21",
		x2: "16.65",
		y2: "16.65"
	}), line({
		x1: "8",
		y1: "11",
		x2: "14",
		y2: "11"
	}));
};
export { ZoomOut };

//# sourceMappingURL=ZoomOut.js.map