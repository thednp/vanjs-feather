import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Server.ts
const Server = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "2",
		y: "2",
		width: "20",
		height: "8",
		rx: "2",
		ry: "2"
	}), rect({
		x: "2",
		y: "14",
		width: "20",
		height: "8",
		rx: "2",
		ry: "2"
	}), line({
		x1: "6",
		y1: "6",
		x2: "6.01",
		y2: "6"
	}), line({
		x1: "6",
		y1: "18",
		x2: "6.01",
		y2: "18"
	}));
};
export { Server };

//# sourceMappingURL=Server.js.map