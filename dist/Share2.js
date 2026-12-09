import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Share2.ts
const Share2 = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "18",
		cy: "5",
		r: "3"
	}), circle({
		cx: "6",
		cy: "12",
		r: "3"
	}), circle({
		cx: "18",
		cy: "19",
		r: "3"
	}), line({
		x1: "8.59",
		y1: "13.51",
		x2: "15.42",
		y2: "17.49"
	}), line({
		x1: "15.41",
		y1: "6.51",
		x2: "8.59",
		y2: "10.49"
	}));
};
export { Share2 };

//# sourceMappingURL=Share2.js.map