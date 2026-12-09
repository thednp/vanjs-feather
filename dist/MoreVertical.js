import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/MoreVertical.ts
const MoreVertical = (props = {}) => {
	const { circle } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "1"
	}), circle({
		cx: "12",
		cy: "5",
		r: "1"
	}), circle({
		cx: "12",
		cy: "19",
		r: "1"
	}));
};
export { MoreVertical };

//# sourceMappingURL=MoreVertical.js.map