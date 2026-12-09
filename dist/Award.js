import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Award.ts
const Award = (props = {}) => {
	const { circle, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "8",
		r: "7"
	}), polyline({ points: "8.21 13.89 7 23 12 20 17 23 15.79 13.88" }));
};
export { Award };

//# sourceMappingURL=Award.js.map