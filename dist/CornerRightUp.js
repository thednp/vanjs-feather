import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/CornerRightUp.ts
const CornerRightUp = (props = {}) => {
	const { polyline, path } = van.tags(svgNamespace);
	return FeatherIcon(props, polyline({ points: "10 9 15 4 20 9" }), path({ d: "M4 20h7a4 4 0 0 0 4-4V4" }));
};
export { CornerRightUp };

//# sourceMappingURL=CornerRightUp.js.map