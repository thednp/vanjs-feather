import van from "vanjs-core";
import { n as svgNamespace, t as FeatherIcon } from "./FeatherIcon-Ck6NgrAf.js";
// src/icons/CheckCircle.ts
const CheckCircle = (props = {}) => {
	const { path, polyline } = van.tags(svgNamespace);
	return FeatherIcon(props, path({ d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }), polyline({ points: "22 4 12 14.01 9 11.01" }));
};
export { CheckCircle };

//# sourceMappingURL=CheckCircle.js.map