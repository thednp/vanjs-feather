import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Terminal.ts
const Terminal = (props = {}) => {
	const { polyline, line } = van.tags(svgNamespace);
	return FeatherIcon(props, polyline({ points: "4 17 10 11 4 5" }), line({
		x1: "12",
		y1: "19",
		x2: "20",
		y2: "19"
	}));
};
export { Terminal };

//# sourceMappingURL=Terminal.js.map