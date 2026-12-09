import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/BarChart2.ts
const BarChart2 = (props = {}) => {
	const { line } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "18",
		y1: "20",
		x2: "18",
		y2: "10"
	}), line({
		x1: "12",
		y1: "20",
		x2: "12",
		y2: "4"
	}), line({
		x1: "6",
		y1: "20",
		x2: "6",
		y2: "14"
	}));
};
export { BarChart2 };

//# sourceMappingURL=BarChart2.js.map