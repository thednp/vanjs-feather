import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Eye.ts
const Eye = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return FeatherIcon(props, path({ d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }), circle({
		cx: "12",
		cy: "12",
		r: "3"
	}));
};
export { Eye };

//# sourceMappingURL=Eye.js.map