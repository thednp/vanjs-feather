import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/CornerUpRight.ts
const CornerUpRight = (props = {}) => {
	const { polyline, path } = van.tags(svgNamespace);
	return FeatherIcon(props, polyline({ points: "15 14 20 9 15 4" }), path({ d: "M4 20v-7a4 4 0 0 1 4-4h12" }));
};
export { CornerUpRight };

//# sourceMappingURL=CornerUpRight.js.map