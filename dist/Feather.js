import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Feather.ts
const Feather = (props = {}) => {
	const { path, line } = van.tags(svgNamespace);
	return FeatherIcon(props, path({ d: "M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" }), line({
		x1: "16",
		y1: "8",
		x2: "2",
		y2: "22"
	}), line({
		x1: "17.5",
		y1: "15",
		x2: "9",
		y2: "15"
	}));
};
export { Feather };

//# sourceMappingURL=Feather.js.map