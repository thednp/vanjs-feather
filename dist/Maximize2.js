import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Maximize2.ts
const Maximize2 = (props = {}) => {
	const { polyline, line } = van.tags(svgNamespace);
	return FeatherIcon(props, polyline({ points: "15 3 21 3 21 9" }), polyline({ points: "9 21 3 21 3 15" }), line({
		x1: "21",
		y1: "3",
		x2: "14",
		y2: "10"
	}), line({
		x1: "3",
		y1: "21",
		x2: "10",
		y2: "14"
	}));
};
export { Maximize2 };

//# sourceMappingURL=Maximize2.js.map