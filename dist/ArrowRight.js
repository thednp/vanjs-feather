import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowRight.ts
const ArrowRight = (props = {}) => {
	const { line, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "5",
		y1: "12",
		x2: "19",
		y2: "12"
	}), polyline({ points: "12 5 19 12 12 19" }));
};
export { ArrowRight };

//# sourceMappingURL=ArrowRight.js.map