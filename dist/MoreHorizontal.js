import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/MoreHorizontal.ts
const MoreHorizontal = (props = {}) => {
	const { circle } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "1"
	}), circle({
		cx: "19",
		cy: "12",
		r: "1"
	}), circle({
		cx: "5",
		cy: "12",
		r: "1"
	}));
};
export { MoreHorizontal };

//# sourceMappingURL=MoreHorizontal.js.map