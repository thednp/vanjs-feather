import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/PlusCircle.ts
const PlusCircle = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), line({
		x1: "12",
		y1: "8",
		x2: "12",
		y2: "16"
	}), line({
		x1: "8",
		y1: "12",
		x2: "16",
		y2: "12"
	}));
};
export { PlusCircle };

//# sourceMappingURL=PlusCircle.js.map