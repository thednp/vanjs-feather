import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Clock.ts
const Clock = (props = {}) => {
	const { circle, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), polyline({ points: "12 6 12 12 16 14" }));
};
export { Clock };

//# sourceMappingURL=Clock.js.map