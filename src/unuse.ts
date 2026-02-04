// @deno-types="npm:@types/express@5"
import {
  type Application,
  type Request,
  type Response,
  type NextFunction,
} from "express";
// @deno-types="npm:@types/express@5"
import * as express from "express";

export function unuseRouter(app: Application, router: express.Router) {
  let index = 0;

  for (const stack of app.router?.stack) {
    const { handle } = stack;
    if (handle == router) {
      app.router.stack.splice(index, 1);
      return --index;
    }
    index++;
  }
}
export function unuseController(
  router: express.Router,
  controller: { path: string; method: string },
) {
  let outterIndex = 0;
  const routerStack = router.stack;

  for (const outterStack of routerStack) {
    const { route } = outterStack;
    const { path, stack: controllerStack } = route ?? { path: undefined };

    if (!path || !controllerStack) {
      continue;
    }

    for (const innerStack of controllerStack) {
      let index = 0;
      const { method } = innerStack;

      if (controller.path == path && controller.method == method) {
        controllerStack.splice(index, 1);
        if (controllerStack.length == 0) {
          routerStack.splice(outterIndex, 1);
        }
        return { pathIndex: outterIndex, methodIndex: index };
      }
      outterIndex++;
    }
  }
}

export function unuseMiddleware(
  appOrRouter: Application | express.Router,
  middleware: (req: Request, res: Response, next: NextFunction) => void,
) {
  if ((appOrRouter as Application).router) {
    const app = appOrRouter as Application;
    let index = 0;

    for (const stack of app.router?.stack) {
      const { handle } = stack;
      if (handle == middleware) {
        app.router.stack.splice(index, 1);
        return index;
      }
      index++;
    }
  } else if ((appOrRouter as express.Router).stack) {
    const router = appOrRouter as express.Router;
    let index = 0;
    for (const stack of router.stack) {
      const { handle } = stack;
      if (handle == middleware) {
        router.stack.splice(index, 1);
        return index;
      }
      index++;
    }
  } else {
    throw Error(`Invalid app is not Application or Router`);
  }
}
