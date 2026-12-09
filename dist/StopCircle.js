import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/StopCircle.ts
const StopCircle = (props = {}) => {
	const { circle, rect } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), rect({
		x: "9",
		y: "9",
		width: "6",
		height: "6"
	}));
};
export { StopCircle };

//# sourceMappingURL=StopCircle.js.map