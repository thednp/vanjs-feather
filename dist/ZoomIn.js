import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ZoomIn.ts
const ZoomIn = (props = {}) => {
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
		x1: "11",
		y1: "8",
		x2: "11",
		y2: "14"
	}), line({
		x1: "8",
		y1: "11",
		x2: "14",
		y2: "11"
	}));
};
export { ZoomIn };

//# sourceMappingURL=ZoomIn.js.map