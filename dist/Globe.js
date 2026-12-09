import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Globe.ts
const Globe = (props = {}) => {
	const { circle, line, path } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), line({
		x1: "2",
		y1: "12",
		x2: "22",
		y2: "12"
	}), path({ d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" }));
};
export { Globe };

//# sourceMappingURL=Globe.js.map