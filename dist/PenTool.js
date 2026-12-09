import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/PenTool.ts
const PenTool = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return FeatherIcon(props, path({ d: "M12 19l7-7 3 3-7 7-3-3z" }), path({ d: "M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" }), path({ d: "M2 2l7.586 7.586" }), circle({
		cx: "11",
		cy: "11",
		r: "2"
	}));
};
export { PenTool };

//# sourceMappingURL=PenTool.js.map