import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowDownLeft.ts
const ArrowDownLeft = (props = {}) => {
	const { line, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "17",
		y1: "7",
		x2: "7",
		y2: "17"
	}), polyline({ points: "17 17 7 17 7 7" }));
};
export { ArrowDownLeft };

//# sourceMappingURL=ArrowDownLeft.js.map