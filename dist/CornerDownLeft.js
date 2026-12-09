import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/CornerDownLeft.ts
const CornerDownLeft = (props = {}) => {
	const { polyline, path } = van.tags(svgNamespace);
	return FeatherIcon(props, polyline({ points: "9 10 4 15 9 20" }), path({ d: "M20 4v7a4 4 0 0 1-4 4H4" }));
};
export { CornerDownLeft };

//# sourceMappingURL=CornerDownLeft.js.map