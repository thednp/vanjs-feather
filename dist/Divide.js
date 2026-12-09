import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Divide.ts
const Divide = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "6",
		r: "2"
	}), line({
		x1: "5",
		y1: "12",
		x2: "19",
		y2: "12"
	}), circle({
		cx: "12",
		cy: "18",
		r: "2"
	}));
};
export { Divide };

//# sourceMappingURL=Divide.js.map