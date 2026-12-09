import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Percent.ts
const Percent = (props = {}) => {
	const { line, circle } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "19",
		y1: "5",
		x2: "5",
		y2: "19"
	}), circle({
		cx: "6.5",
		cy: "6.5",
		r: "2.5"
	}), circle({
		cx: "17.5",
		cy: "17.5",
		r: "2.5"
	}));
};
export { Percent };

//# sourceMappingURL=Percent.js.map