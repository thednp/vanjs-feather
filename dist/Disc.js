import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Disc.ts
const Disc = (props = {}) => {
	const { circle } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), circle({
		cx: "12",
		cy: "12",
		r: "3"
	}));
};
export { Disc };

//# sourceMappingURL=Disc.js.map