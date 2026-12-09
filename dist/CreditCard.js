import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/CreditCard.ts
const CreditCard = (props = {}) => {
	const { rect, line } = van.tags(svgNamespace);
	return FeatherIcon(props, rect({
		x: "1",
		y: "4",
		width: "22",
		height: "16",
		rx: "2",
		ry: "2"
	}), line({
		x1: "1",
		y1: "10",
		x2: "23",
		y2: "10"
	}));
};
export { CreditCard };

//# sourceMappingURL=CreditCard.js.map