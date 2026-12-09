import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Smartphone.ts
const Smartphone = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "5",
		y: "2",
		width: "14",
		height: "20",
		rx: "2",
		ry: "2"
	}), line({
		x1: "12",
		y1: "18",
		x2: "12.01",
		y2: "18"
	}));
};
export { Smartphone };

//# sourceMappingURL=Smartphone.js.map