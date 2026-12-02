import { expect, type Page } from "@playwright/test";

import { PORTFOLIO_ANSWERS } from "../fixtures/assessment-answers";

export async function startAssessment(page: Page) {
  await page.goto("/");
  await Promise.all([
    page.waitForURL(/\/test$/),
    page.getByRole("link", { name: "내 칵테일 찾기" }).click(),
  ]);
  await expect(page.getByLabel("질문 1 / 8")).toBeVisible();
}

export async function selectSingleAnswer(page: Page, value: string) {
  await page.locator(`label:has(input[type="radio"][value="${value}"])`).click();
}

export async function selectMultipleAnswer(page: Page, value: string) {
  await page.locator(`label:has(input[type="checkbox"][value="${value}"])`).click();
}

async function continueToNextQuestion(page: Page) {
  await page.getByRole("button", { name: "다음 질문" }).click();
}

export async function reachPreferredFlavors(page: Page) {
  const singleAnswers = [
    PORTFOLIO_ANSWERS.sweet,
    PORTFOLIO_ANSWERS.sour,
    PORTFOLIO_ANSWERS.bitter,
    PORTFOLIO_ANSWERS["alcohol-intensity"],
    PORTFOLIO_ANSWERS.refreshing,
  ];

  for (const answer of singleAnswers) {
    await selectSingleAnswer(page, answer);
    await continueToNextQuestion(page);
  }

  await expect(page.getByLabel("질문 6 / 8")).toBeVisible();
}

export async function submitAssessment(page: Page) {
  await reachPreferredFlavors(page);

  for (const answer of PORTFOLIO_ANSWERS["preferred-flavors"]) {
    await selectMultipleAnswer(page, answer);
  }
  await continueToNextQuestion(page);

  for (const answer of PORTFOLIO_ANSWERS["avoided-flavors"]) {
    await selectMultipleAnswer(page, answer);
  }
  await continueToNextQuestion(page);

  for (const answer of PORTFOLIO_ANSWERS["preferred-base-spirits"]) {
    await selectMultipleAnswer(page, answer);
  }
  await page.getByRole("button", { name: "결과 확인하기" }).click();
}

export async function completeAssessment(page: Page) {
  await startAssessment(page);
  await submitAssessment(page);
  await expect(page).toHaveURL(/\/result$/);
  await expect(page.getByText("당신과 가장 잘 어울리는 칵테일은", { exact: true })).toBeVisible();
}
