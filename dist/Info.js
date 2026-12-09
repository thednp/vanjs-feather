import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Info.ts
const Info = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), line({
		x1: "12",
		y1: "16",
		x2: "12",
		y2: "12"
	}), line({
		x1: "12",
		y1: "8",
		x2: "12.01",
		y2: "8"
	}));
};
export { Info };

//# sourceMappingURL=Info.js.map