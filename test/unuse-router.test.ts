import { test, expect } from "bun:test";
import { unuseRouter } from "../src/unuse.ts";
import express, { Router, Request, Response } from "express";

test("Test unuse 1 router with 1 router", () => {
  const app = express();
  const router = Router();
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

  app.use("/router", router);

  expect(app.router.stack.length).toBe(1);
  unuseRouter(app, router);
  expect(app.router.stack.length).toBe(0);
});

test("Test unuse 1 router with 2 routers", () => {
  const app = express();
  const router = Router();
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

  const router2 = Router();
  router2.get("getController2", (req: Request, res: Response) => {
    console.log("get");
  });

  router2.post("postController2", (req: Request, res: Response) => {
    console.log("post");
  });

  router2.put("putController2", (req: Request, res: Response) => {
    console.log("post");
  });

  router2.patch("patchController2", (req: Request, res: Response) => {
    console.log("patch");
  });

  app.use(router);
  app.use(router2);
  expect(app.router.stack.length).toBe(2);
  unuseRouter(app, router);
  expect(app.router.stack.length).toBe(1);
});

test("Test unuse 2 routers with 2 routers", () => {
  const app = express();
  const router = Router();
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

  const router2 = Router();
  router2.get("getController2", (req: Request, res: Response) => {
    console.log("get");
  });

  router2.post("postController2", (req: Request, res: Response) => {
    console.log("post");
  });

  router2.put("putController2", (req: Request, res: Response) => {
    console.log("post");
  });

  router2.patch("patchController2", (req: Request, res: Response) => {
    console.log("patch");
  });

  app.use(router);
  app.use(router2);
  expect(app.router.stack.length).toBe(2);
  unuseRouter(app, router2);
  expect(app.router.stack.length).toBe(1);
  unuseRouter(app, router);
  expect(app.router.stack.length).toBe(0);
});

test("Test unuse 2 routers with 2 routers and add 2 back", () => {
  const app = express();
  const router = Router();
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

  const router2 = Router();
  router2.get("getController2", (req: Request, res: Response) => {
    console.log("get");
  });

  router2.post("postController2", (req: Request, res: Response) => {
    console.log("post");
  });

  router2.put("putController2", (req: Request, res: Response) => {
    console.log("post");
  });

  router2.patch("patchController2", (req: Request, res: Response) => {
    console.log("patch");
  });

  app.use(router);
  app.use(router2);
  expect(app.router.stack.length).toBe(2);

  unuseRouter(app, router2);
  expect(app.router.stack.length).toBe(1);

  unuseRouter(app, router);
  expect(app.router.stack.length).toBe(0);

  app.use(router);
  app.use(router2);
  expect(app.router.stack.length).toBe(2);
});

test("Uninstall no route, with controller", () => {
  const app = express();
  app.get("/controller", (req: Request, res: Response) => {
    console.log("get");
  });

  const router = Router();
  unuseRouter(app, router);
});

test("Test unuse unuse 1 controller from router with controller with 2 routes", () => {
  const app = express();

  const controller = function con(req: Request, res: Response) {
    console.log("patch");
  };

  const router = Router();
  router.get("/method", controller);

  const controller2 = function con(req: Request, res: Response) {
    console.log("put");
  };

  const router2 = Router();
  router2.get("/method2", controller2);
  app.use(router2);
  app.use(router);
  expect(app.router.stack.length).toBe(2);
  let index = unuseRouter(app, router) as number;
  expect(index).toEqual(0);

  let ind2 = unuseRouter(app, router);
  expect(ind2).toBeUndefined();

  expect(app.router.stack.length).toBe(1);

  unuseRouter(app, router2);
  expect(app.router.stack.length).toBe(0);
});
