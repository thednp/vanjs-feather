import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowDownCircle.ts
const ArrowDownCircle = (props = {}) => {
	const { circle, polyline, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), polyline({ points: "8 12 12 16 16 12" }), line({
		x1: "12",
		y1: "8",
		x2: "12",
		y2: "16"
	}));
};
export { ArrowDownCircle };

//# sourceMappingURL=ArrowDownCircle.js.map