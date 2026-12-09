import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Layout.ts
const Layout = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "2",
		ry: "2"
	}), line({
		x1: "3",
		y1: "9",
		x2: "21",
		y2: "9"
	}), line({
		x1: "9",
		y1: "21",
		x2: "9",
		y2: "9"
	}));
};
export { Layout };

//# sourceMappingURL=Layout.js.map