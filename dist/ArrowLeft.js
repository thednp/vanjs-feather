import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowLeft.ts
const ArrowLeft = (props = {}) => {
	const { line, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "19",
		y1: "12",
		x2: "5",
		y2: "12"
	}), polyline({ points: "12 19 5 12 12 5" }));
};
export { ArrowLeft };

//# sourceMappingURL=ArrowLeft.js.map