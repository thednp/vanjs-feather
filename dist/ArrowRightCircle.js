import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowRightCircle.ts
const ArrowRightCircle = (props = {}) => {
	const { circle, polyline, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), polyline({ points: "12 16 16 12 12 8" }), line({
		x1: "8",
		y1: "12",
		x2: "16",
		y2: "12"
	}));
};
export { ArrowRightCircle };

//# sourceMappingURL=ArrowRightCircle.js.map