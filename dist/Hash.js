import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Hash.ts
const Hash = (props = {}) => {
	const { line } = van.tags(svgNamespace);
	return FeatherIcon(props, line({
		x1: "4",
		y1: "9",
		x2: "20",
		y2: "9"
	}), line({
		x1: "4",
		y1: "15",
		x2: "20",
		y2: "15"
	}), line({
		x1: "10",
		y1: "3",
		x2: "8",
		y2: "21"
	}), line({
		x1: "16",
		y1: "3",
		x2: "14",
		y2: "21"
	}));
};
export { Hash };

//# sourceMappingURL=Hash.js.map