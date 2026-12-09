import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowUpLeft.ts
const ArrowUpLeft = (props = {}) => {
	const { line, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "17",
		y1: "17",
		x2: "7",
		y2: "7"
	}), polyline({ points: "7 17 7 7 17 7" }));
};
export { ArrowUpLeft };

//# sourceMappingURL=ArrowUpLeft.js.map