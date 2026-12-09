import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/X.ts
const X = (props = {}) => {
	const { line } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "18",
		y1: "6",
		x2: "6",
		y2: "18"
	}), line({
		x1: "6",
		y1: "6",
		x2: "18",
		y2: "18"
	}));
};
export { X };

//# sourceMappingURL=X.js.map