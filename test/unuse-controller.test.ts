import { test, expect } from "bun:test";
import { unuseController, unuseRouter } from "../src/unuse.ts";
import express, { Router, Request, Response } from "express";

test("Test unuse 4 controllers on 1 router", () => {
  const router = Router();
  const constoller = function handle(req: Request, res: Response) {
    console.log("get");
  };
  router.get("getController", constoller);

  router.post("postController", (req: Request, res: Response) => {
    console.log("post");
  });

  router.put("putController", (req: Request, res: Response) => {
    console.log("put");
  });

  router.patch("patchController", (req: Request, res: Response) => {
    console.log("patch");
  });

  expect(router.stack.length).toBe(4);
  unuseController(router, { path: "getController", method: "get" });
  expect(router.stack.length).toBe(3);

  unuseController(router, { path: "postController", method: "post" });
  expect(router.stack.length).toBe(2);

  unuseController(router, { path: "putController", method: "put" });
  expect(router.stack.length).toBe(1);

  unuseController(router, {
    path: "patchController",
    method: "patch",
  });
  expect(router.stack.length).toBe(0);
});
test("Test unuse 4 controllers on 1 router", () => {
  const router = Router();
  const constoller = function handle(req: Request, res: Response) {
    console.log("get");
  };
  router.get("/getController", constoller);

  router.post("postController/", (req: Request, res: Response) => {
    console.log("post");
  });

  router.put("/putController/", (req: Request, res: Response) => {
    console.log("put");
  });

  router.patch("patchController", (req: Request, res: Response) => {
    console.log("patch");
  });

  expect(router.stack.length).toBe(4);
  unuseController(router, { path: "/getController", method: "get" });
  expect(router.stack.length).toBe(3);

  unuseController(router, { path: "postController/", method: "post" });
  expect(router.stack.length).toBe(2);

  unuseController(router, { path: "/putController/", method: "put" });
  expect(router.stack.length).toBe(1);

  unuseController(router, {
    path: "patchController",
    method: "patch",
  });
  expect(router.stack.length).toBe(0);
});
/*
test("Test unuse 4 controllers on 1 router", () => {
  const router = Router();
  const constoller = function handle(req: Request, res: Response) {
    console.log("get");
  };
  router
    .get("controller", constoller)
    .post("controller", (req: Request, res: Response) => {
      console.log("post");
    })
    .put("controller", (req: Request, res: Response) => {
      console.log("put");
    })
    .patch("controller", (req: Request, res: Response) => {
      console.log("patch");
    });

  console.error(JSON.stringify(router.stack[0].route!));
  expect(router.stack.length).toBe(1);
  expect(router.stack[0].route!.stack.length).toBe(4);

  unuseController(router, { path: "controller", method: "get" });
  expect(router.stack[0].route!.stack.length).toBe(3);
  expect(router.stack.length).toBe(1);

  unuseController(router, { path: "controller", method: "post" });
  expect(router.stack[0].route!.stack.length).toBe(1);
  expect(router.stack.length).toBe(1);

  unuseController(router, { path: "controller", method: "put" });
  expect(router.stack[0].route!.stack.length).toBe(1);
  expect(router.stack.length).toBe(1);

  unuseController(router, {
    path: "controller",
    method: "patch",
  });
  expect(router.stack.length).toBe(0);
});*/
