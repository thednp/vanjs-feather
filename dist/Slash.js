import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Slash.ts
const Slash = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), line({
		x1: "4.93",
		y1: "4.93",
		x2: "19.07",
		y2: "19.07"
	}));
};
export { Slash };

//# sourceMappingURL=Slash.js.map