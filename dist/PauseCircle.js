import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/PauseCircle.ts
const PauseCircle = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), line({
		x1: "10",
		y1: "15",
		x2: "10",
		y2: "9"
	}), line({
		x1: "14",
		y1: "15",
		x2: "14",
		y2: "9"
	}));
};
export { PauseCircle };

//# sourceMappingURL=PauseCircle.js.map