import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/Voicemail.ts
const Voicemail = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return FeatherIcon(props, circle({
		cx: "5.5",
		cy: "11.5",
		r: "4.5"
	}), circle({
		cx: "18.5",
		cy: "11.5",
		r: "4.5"
	}), line({
		x1: "5.5",
		y1: "16",
		x2: "18.5",
		y2: "16"
	}));
};
export { Voicemail };

//# sourceMappingURL=Voicemail.js.map