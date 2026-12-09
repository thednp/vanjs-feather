import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowUp.ts
const ArrowUp = (props = {}) => {
	const { line, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "12",
		y1: "19",
		x2: "12",
		y2: "5"
	}), polyline({ points: "5 12 12 5 19 12" }));
};
export { ArrowUp };

//# sourceMappingURL=ArrowUp.js.map