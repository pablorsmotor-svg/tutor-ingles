// Hilo aparte donde se ejecuta el modelo de IA, para que la app no se congele mientras piensa.
import { WebWorkerMLCEngineHandler } from "./vendor/web-llm/index.js";
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = (msg) => handler.onmessage(msg);
