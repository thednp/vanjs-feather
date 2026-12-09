import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Truck.ts
const Truck = (props = {}) => {
	const { rect, polygon, circle } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "1",
		y: "3",
		width: "15",
		height: "13"
	}), polygon({ points: "16 8 20 8 23 11 23 16 16 16 16 8" }), circle({
		cx: "5.5",
		cy: "18.5",
		r: "2.5"
	}), circle({
		cx: "18.5",
		cy: "18.5",
		r: "2.5"
	}));
};
export { Truck };

//# sourceMappingURL=Truck.js.map