import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Battery.ts
const Battery = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "1",
		y: "6",
		width: "18",
		height: "12",
		rx: "2",
		ry: "2"
	}), line({
		x1: "23",
		y1: "13",
		x2: "23",
		y2: "11"
	}));
};
export { Battery };

//# sourceMappingURL=Battery.js.map