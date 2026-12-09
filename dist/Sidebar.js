import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Sidebar.ts
const Sidebar = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "2",
		ry: "2"
	}), line({
		x1: "9",
		y1: "3",
		x2: "9",
		y2: "21"
	}));
};
export { Sidebar };

//# sourceMappingURL=Sidebar.js.map