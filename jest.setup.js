// React Router usa TextEncoder, que jsdom no trae: lo tomamos del módulo "util" de Node.
import { TextEncoder, TextDecoder } from "node:util";

Object.assign(globalThis, { TextEncoder, TextDecoder });
