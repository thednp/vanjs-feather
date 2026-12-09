import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/VolumeX.ts
const VolumeX = (props = {}) => {
	const { polygon, line } = van.tags(svgNamespace);
	return FeatherIcon(props, polygon({ points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }), line({
		x1: "23",
		y1: "9",
		x2: "17",
		y2: "15"
	}), line({
		x1: "17",
		y1: "9",
		x2: "23",
		y2: "15"
	}));
};
export { VolumeX };

//# sourceMappingURL=VolumeX.js.map