import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Archive.ts
const Archive = (props = {}) => {
	const { polyline, rect, line } = van.tags(svgNamespace);
	return FeatherIcon(props, polyline({ points: "21 8 21 21 3 21 3 8" }), rect({
		x: "1",
		y: "3",
		width: "22",
		height: "5"
	}), line({
		x1: "10",
		y1: "12",
		x2: "14",
		y2: "12"
	}));
};
export { Archive };

//# sourceMappingURL=Archive.js.map