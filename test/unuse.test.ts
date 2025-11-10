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

  app.use(router);

  expect(app.router.stack.length === 1);
  unuseRouter(app, router);
  expect(app.router.stack.length === 0);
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

  app.use(router);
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
  expect(app.router.stack.length === 2);
  unuseRouter(app, router);
  expect(app.router.stack.length === 1);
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

  app.use(router);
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
  expect(app.router.stack.length === 2);
  unuseRouter(app, router2);
  expect(app.router.stack.length === 1);
  unuseRouter(app, router);
  expect(app.router.stack.length === 0);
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

  app.use(router);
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
  expect(app.router.stack.length === 2);

  unuseRouter(app, router2);
  expect(app.router.stack.length === 1);

  unuseRouter(app, router);
  expect(app.router.stack.length === 0);

  app.use(router);
  app.use(router2);
  expect(app.router.stack.length === 2);
});
