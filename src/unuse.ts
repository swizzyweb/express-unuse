import type { Application, Router } from "express";

export function unuseRouter(app: Application, router: Router) {
  let index = 0;

  for (const stack of app.router?.stack) {
    const { handle } = stack;

    if (handle === router) {
      app.router.stack.splice(index, 1);
    }

    index++;
  }
}
