import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/PlayCircle.ts
const PlayCircle = (props = {}) => {
	const { circle, polygon } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), polygon({ points: "10 8 16 12 10 16 10 8" }));
};
export { PlayCircle };

//# sourceMappingURL=PlayCircle.js.map