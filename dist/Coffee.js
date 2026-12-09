import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Coffee.ts
const Coffee = (props = {}) => {
	const { path, line } = van.tags(svgNamespace);
	return FeatherIcon(props, path({ d: "M18 8h1a4 4 0 0 1 0 8h-1" }), path({ d: "M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" }), line({
		x1: "6",
		y1: "1",
		x2: "6",
		y2: "4"
	}), line({
		x1: "10",
		y1: "1",
		x2: "10",
		y2: "4"
	}), line({
		x1: "14",
		y1: "1",
		x2: "14",
		y2: "4"
	}));
};
export { Coffee };

//# sourceMappingURL=Coffee.js.map