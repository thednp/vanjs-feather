import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/ShoppingCart.ts
const ShoppingCart = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "9",
		cy: "21",
		r: "1"
	}), circle({
		cx: "20",
		cy: "21",
		r: "1"
	}), path({ d: "M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" }));
};
export { ShoppingCart };

//# sourceMappingURL=ShoppingCart.js.map