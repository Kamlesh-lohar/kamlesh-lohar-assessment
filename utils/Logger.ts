import { test } from '@playwright/test';

export class Logger {
  static async logStep(stepName: string) {
    console.log(`[STEP]: ${stepName}`);
    await test.step(stepName, async () => {});
  }
}