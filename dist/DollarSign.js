import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/DollarSign.ts
const DollarSign = (props = {}) => {
	const { line, path } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "12",
		y1: "1",
		x2: "12",
		y2: "23"
	}), path({ d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" }));
};
export { DollarSign };

//# sourceMappingURL=DollarSign.js.map