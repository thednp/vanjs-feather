import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/CornerRightDown.ts
const CornerRightDown = (props = {}) => {
	const { polyline, path } = van.tags(svgNamespace);
	return FeatherIcon(props, polyline({ points: "10 15 15 20 20 15" }), path({ d: "M4 4h7a4 4 0 0 1 4 4v12" }));
};
export { CornerRightDown };

//# sourceMappingURL=CornerRightDown.js.map