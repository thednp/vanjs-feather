import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ToggleRight.ts
const ToggleRight = (props = {}) => {
	const { rect, circle } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "1",
		y: "5",
		width: "22",
		height: "14",
		rx: "7",
		ry: "7"
	}), circle({
		cx: "16",
		cy: "12",
		r: "3"
	}));
};
export { ToggleRight };

//# sourceMappingURL=ToggleRight.js.map