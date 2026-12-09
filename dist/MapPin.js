import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/MapPin.ts
const MapPin = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return FeatherIcon(props, path({ d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }), circle({
		cx: "12",
		cy: "10",
		r: "3"
	}));
};
export { MapPin };

//# sourceMappingURL=MapPin.js.map