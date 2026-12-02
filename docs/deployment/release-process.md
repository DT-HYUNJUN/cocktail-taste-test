# Production Release Process

Status: Current production runbook
Last Updated: 2026-12-02

## 1. Deployment targets and CI

The production web app runs on AWS Amplify Hosting at `www.cocktailtaste.site`. The API runs on API Gateway HTTP API and AWS Lambda in Singapore (`ap-southeast-1`). Lambda connects to Neon PostgreSQL through its pooled endpoint over verified TLS. Keep the platform configuration in [Deployment Environments](environments.md).

[GitHub Actions CI](../../.github/workflows/ci.yml) runs on pull requests and pushes to `main`. It installs with the frozen lockfile and runs `pnpm check`, Web Playwright E2E, PostgreSQL integration tests, and NestJS HTTP E2E. The workflow validates the repository. Amplify handles the web build and SAM handles the API deployment.

## 2. Prepare the release

1. Identify the release commit and retain the previous successful Amplify deployment and schema-compatible Lambda artifact as rollback targets.
2. Confirm the quality gates passed. Review Web/API Contract compatibility and deploy compatible versions in an order that keeps both the currently running Web and the new Web working during rollout.
3. For a database change, complete the [Neon data release gate](#3-neon-data-release-gate) before Lambda receives traffic for the new release.
4. For an API change, build the Lambda package and validate the template from the repository root.

```powershell
pnpm.cmd check
pnpm.cmd package:lambda
sam validate --lint --template-file infrastructure/sam/template.yaml --region ap-southeast-1
sam build --template-file infrastructure/sam/template.yaml
```

Record the commit, ZIP SHA-256, and compressed and uncompressed sizes. The SAM template references the staged package directory. Review the change set for the existing Singapore stack before executing it, including IAM access, API routes, throttling, and log retention. Apply production changes only with the required release approval. [SAM template](../../infrastructure/sam/template.yaml) · [Stack configuration](../../infrastructure/sam/samconfig.toml)

## 3. Neon data release gate

1. Use the direct endpoint and the approved maintenance credentials for migrations, seed operations, and backups. Keep Lambda on the pooled endpoint and verify the runtime role separately.
2. Create and verify an encrypted pre-migration backup. Restore it into an isolated database or branch and run the restore checks. [Backup](database-backup.md) · [Restore](database-restore.md)
3. Run `pnpm --filter api db:show`, run `pnpm --filter api db:migrate` once from the approved release environment, then run `db:show` again to confirm that there are no pending migrations. Keep migration and seed operations outside Lambda startup.
4. Verify effective table grants for schema changes. Result sharing requires runtime `SELECT`, `INSERT`, and `DELETE` on `shared_results`.
5. Seed only when catalog rows are needed. Require zero inserts on a repeated seed and review any catalog activation separately.
6. Stop the release on a failed backup, restore, migration, or grant check. Keep the current application version while diagnosing the failure.

Record backup checksum, migration identifiers, grant checks, seed counts when applicable, and rollback compatibility.

## 4. Deploy the API and Web

1. **API.** Deploy the reviewed SAM change set to `ap-southeast-1`. The Lambda execution role reads the HMAC and database-password `SecureString` parameters with `ssm:GetParameters`. Supply parameter names and Neon pooled connection settings to the stack.
2. **Web.** Verify that the Amplify production branch uses the root [build specification](../../amplify.yml) with `apps/web` as the app root. Set the server-side `API_BASE_URL` to the SAM stack's HTTP API URL, including its `/prod` stage. Configure `API_AWS_REGION`, `API_HMAC_SECRET_PARAMETER_NAME`, and the approved `API_REQUEST_TIMEOUT_MS` and `SENTRY_DSN` values as applicable.
3. **SSR permissions.** The Amplify SSR Compute role reads the same HMAC `SecureString` with `ssm:GetParameter`. Give that role access to the signing parameter only. Keep decrypted HMAC and database values out of build variables, `.env.production`, artifacts, shell history, and logs.
4. **Amplify build.** Verify the production build for the selected commit. When changing Amplify server-side variables, run a new build so the build spec can pass the lookup configuration to the Next.js runtime.

Follow the [security and rotation procedure](serverless-security.md#2-replay-and-rotation-policy) for HMAC changes. Both runtimes cache the SSM value, so a parameter update requires a coordinated runtime refresh.

## 5. Verify and observe

- Check the public domain and run the anonymous assessment through the same-origin Next.js Route Handler. Verify the taste profile, recommendation, and explanation for known valid answers.
- Use signed API checks for `GET /health` and `GET /health/ready`. The readiness endpoint executes a database query. Verify invalid-signature rejection and expected response shapes with an approved test procedure.
- Verify share-page reads. Exercise public share creation with approved test data when the release needs a write-path check.
- Observe API Gateway and Lambda metrics and sanitized CloudWatch logs, Sentry errors, and Neon usage. Check cold-path latency against the Web timeout. The recommendation Route Handler can retry once on transient upstream failures.
- Record the deployed Amplify build and commit, Lambda artifact checksum, stack change set, database changes if any, verification results, and rollback owner.

## 6. Rollback

Restore the previous successful Amplify deployment and the corresponding server configuration when the Web release fails. For an API rollback, restore the previous schema-compatible Lambda artifact through a reviewed SAM change set. Confirm the HMAC configuration and rerun the smoke checks after either rollback.

Preserve database evidence when a migration fails. Review schema compatibility before restoring an older application version. Use the [database restore procedure](database-restore.md) to validate recovery in isolation before an approved cutover. Keep `db:revert` and production restores as explicit, reviewed operations.
