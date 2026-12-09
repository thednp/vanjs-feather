import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/MinusSquare.ts
const MinusSquare = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "2",
		ry: "2"
	}), line({
		x1: "8",
		y1: "12",
		x2: "16",
		y2: "12"
	}));
};
export { MinusSquare };

//# sourceMappingURL=MinusSquare.js.map