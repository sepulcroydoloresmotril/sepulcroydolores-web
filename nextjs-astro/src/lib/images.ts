import { images, type ImageEntry, type ImageKey } from "../data/images";
import { isLxxvVisible } from "./lxxv";

/** false si la imagen es del LXXV y la variable está apagada. */
export function isImageVisible(key: ImageKey): boolean {
	const entry: ImageEntry = images[key];
	return !entry.lxxv || isLxxvVisible();
}
