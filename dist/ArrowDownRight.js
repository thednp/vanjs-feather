import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ArrowDownRight.ts
const ArrowDownRight = (props = {}) => {
	const { line, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "7",
		y1: "7",
		x2: "17",
		y2: "17"
	}), polyline({ points: "17 7 17 17 7 17" }));
};
export { ArrowDownRight };

//# sourceMappingURL=ArrowDownRight.js.map