import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Plus.ts
const Plus = (props = {}) => {
	const { line } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "12",
		y1: "5",
		x2: "12",
		y2: "19"
	}), line({
		x1: "5",
		y1: "12",
		x2: "19",
		y2: "12"
	}));
};
export { Plus };

//# sourceMappingURL=Plus.js.map