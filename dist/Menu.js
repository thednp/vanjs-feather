import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Menu.ts
const Menu = (props = {}) => {
	const { line } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "3",
		y1: "12",
		x2: "21",
		y2: "12"
	}), line({
		x1: "3",
		y1: "6",
		x2: "21",
		y2: "6"
	}), line({
		x1: "3",
		y1: "18",
		x2: "21",
		y2: "18"
	}));
};
export { Menu };

//# sourceMappingURL=Menu.js.map