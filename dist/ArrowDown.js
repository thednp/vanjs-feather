import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowDown.ts
const ArrowDown = (props = {}) => {
	const { line, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "12",
		y1: "5",
		x2: "12",
		y2: "19"
	}), polyline({ points: "19 12 12 19 5 12" }));
};
export { ArrowDown };

//# sourceMappingURL=ArrowDown.js.map