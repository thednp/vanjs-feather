import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Send.ts
const Send = (props = {}) => {
	const { line, polygon } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "22",
		y1: "2",
		x2: "11",
		y2: "13"
	}), polygon({ points: "22 2 15 22 11 13 2 9 22 2" }));
};
export { Send };

//# sourceMappingURL=Send.js.map