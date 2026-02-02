import { test, expect } from "bun:test";
import { unuseController, unuseMiddleware, unuseRouter } from "../src/unuse.ts";
import express, {
  json,
  Router,
  Request,
  Response,
  NextFunction,
} from "express";

test("Test unuse 1 middleware with 1 middleware", () => {
  const app = express();
  const j = json();
  app.use(j);
  expect(app.router.stack.length).toBe(1);
  unuseMiddleware(app, j);
  expect(app.router.stack.length).toBe(0);
});

test("Test unuse 1 middleware with 2 middlewares", () => {
  const app = express();
  const middleware = json();
  const middleware2 = (
    req: Request,
    res: Response,
    next: (req: Request, res: Response, next: NextFunction) => void,
  ) => {};
  app.use(middleware);
  app.use(middleware2);

  expect(app.router.stack.length).toBe(2);
  unuseMiddleware(app, middleware2);
  expect(app.router.stack.length).toBe(1);
});

test("Test unuse 1 with 2 of same middleware", () => {
  const app = express();
  const middleware = json();
  const middleware2 = json();
  app.use(middleware);
  app.use(middleware2);

  expect(app.router.stack.length).toBe(2);
  unuseMiddleware(app, middleware2);
  expect(app.router.stack.length).toBe(1);
});

test("Test unuse router with 1 router 1 middleware", () => {
  const app = express();
  const router = Router();
  const middleware = json();
  router.get("getController", (req: Request, res: Response) => {
    console.log("get");
  });

  router.post("postController", (req: Request, res: Response) => {
    console.log("post");
  });

  router.put("putController", (req: Request, res: Response) => {
    console.log("post");
  });

  router.patch("patchController", (req: Request, res: Response) => {
    console.log("patch");
  });
  app.use(middleware);
  router.use(middleware);
  app.use(router);
  expect(app.router.stack.length).toBe(2);
  unuseRouter(app, router);
  expect(app.router.stack.length).toBe(1);
  unuseMiddleware(app, middleware);
  expect(app.router.stack.length).toBe(0);
});
test("Test unuse router with 1 router 1 middleware", () => {
  const app = express();
  const router = Router();
  const middleware = json();
  router.get("getController", (req: Request, res: Response) => {
    console.log("get");
  });

  router.post("postController", (req: Request, res: Response) => {
    console.log("post");
  });

  router.put("putController", (req: Request, res: Response) => {
    console.log("post");
  });

  router.patch("patchController", (req: Request, res: Response) => {
    console.log("patch");
  });

  const routerMiddleware = json();
  router.use(routerMiddleware);
  app.use(middleware);
  app.use(router);
  expect(router.stack.length).toEqual(5);
  expect(app.router.stack.length).toBe(2);
  unuseMiddleware(router, routerMiddleware);
  expect(router.stack.length).toEqual(4);

  unuseController(router, { path: "getController", method: "get" });
  expect(router.stack.length).toBe(3);
  expect(app.router.stack.length).toBe(2);
  unuseRouter(app, router);
  expect(app.router.stack.length).toBe(1);
  unuseMiddleware(app, middleware);
  expect(app.router.stack.length).toBe(0);
});
