import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Image.ts
const Image = (props = {}) => {
	const { rect, circle, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "2",
		ry: "2"
	}), circle({
		cx: "8.5",
		cy: "8.5",
		r: "1.5"
	}), polyline({ points: "21 15 16 10 5 21" }));
};
export { Image };

//# sourceMappingURL=Image.js.map