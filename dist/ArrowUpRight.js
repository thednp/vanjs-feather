import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowUpRight.ts
const ArrowUpRight = (props = {}) => {
	const { line, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "7",
		y1: "17",
		x2: "17",
		y2: "7"
	}), polyline({ points: "7 7 17 7 17 17" }));
};
export { ArrowUpRight };

//# sourceMappingURL=ArrowUpRight.js.map