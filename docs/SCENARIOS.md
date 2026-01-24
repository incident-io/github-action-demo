# Demo Scenarios - Detailed Guide

Comprehensive documentation for each demo scenario including trigger methods, expected outputs, and customer value.

## Table of Contents

1. [CI Pipeline Failure](#scenario-1-ci-pipeline-failure)
2. [Production Deployment Failure](#scenario-2-production-deployment-failure)
3. [Critical Pull Request](#scenario-3-critical-pull-request)
4. [Custom Business Logic](#scenario-4-custom-business-logic)

---

## Scenario 1: CI Pipeline Failure

### Overview

**Duration:** 2-3 minutes

Demonstrates automatic alerting when CI workflows fail.

### Customer Value Proposition

**Problem:** Broken builds block deployments and affect team productivity. Teams often don't notice failures immediately.

**Solution:** Instant alerts when CI fails, with direct links to logs and context about what broke.

**Impact:**
- Reduces mean time to detection (MTTD) from hours to seconds
- Prevents broken code from reaching production
- Automatic routing to the right team via catalog
- Auto-resolves when CI succeeds, reducing manual cleanup

### How to Trigger

**Option 1: Master Trigger (Recommended)**
1. Navigate to **Actions → Demo Trigger**
2. Click "Run workflow"
3. Select `trigger-ci-alert` from dropdown
4. Click "Run workflow"

**Option 2: Automatic (Real Usage)**
- Push code that breaks tests
- Alert triggers automatically when CI fails

### What Happens

**Timeline:**
1. **T+0s:** CI workflow starts
2. **T+30s:** Tests fail (intentionally)
3. **T+35s:** CI workflow completes with failure status
4. **T+40s:** Alert workflow triggers (`workflow_run` event)
5. **T+50s:** Alert appears in incident.io
6. **Later:** When CI succeeds on the same branch, alert auto-resolves

**Expected Alert:**
```
Title: CI Pipeline Failed in [your-repo]
Severity: Error
Status: Firing
Deduplication Key: ci-failure-[repo]-main

Description:
🚨 CI pipeline is failing on the `refs/heads/main` branch.

Workflow: CI
Run: #42 (link)
Triggered by: octocat
Commit: abc123def456 (link)

Impact:
- Blocks merging to refs/heads/main
- May indicate broken tests or build issues

Next Steps:
1. Review failed tests in the workflow logs
2. Check recent commits for breaking changes
3. Fix and re-run the pipeline

Custom Fields:
- service: payment-api
- team: payments-team
- environment: ci
- ci_pipeline: true
```

### Key Features Demonstrated

1. **Event Filtering**
   ```yaml
   if: github.event.workflow_run.conclusion == 'failure'
   ```
   Optionally add branch filtering for specific branches. Uses native GitHub Actions filtering for better performance.

2. **Deduplication & Auto-Resolution**
   ```yaml
   deduplication-key: "ci-failure-{{repo}}-{{headBranch}}"
   ```
   Multiple failures on the same branch group together. Uses `headBranch` instead of `ref` to enable auto-resolution when CI succeeds.

3. **Custom Fields for Routing**
   - Automatically routes to payments team
   - Tagged as CI environment
   - Marked as ci_pipeline for filtering

### Verification Steps

1. ✅ Alert appears in incident.io within 60 seconds
2. ✅ Alert severity is "error" (not critical)
3. ✅ Direct link to workflow run works
4. ✅ Custom fields show: service=payment-api, team=payments-team
5. ✅ Deduplication key format: `ci-failure-[repo]-main`
6. ✅ Alert auto-resolves when CI succeeds on the same branch

### Troubleshooting

**Alert doesn't appear:**
- Check GitHub Actions logs for errors
- Verify INCIDENT_IO_API_KEY secret is set
- Verify INCIDENT_IO_ALERT_SOURCE_ID secret is set
- Verify the workflow_run event is being triggered

**Alert appears but wrong severity:**
- Check `severity:` field in workflow (should be "error")

---

## Scenario 2: Production Deployment Failure

### Overview

**Duration:** 2-3 minutes

Demonstrates critical alerts for production deployment failures with automatic rollback and alert resolution.

### Customer Value Proposition

**Problem:** Production deployments fail and teams waste time manually tracking rollbacks and cleaning up alerts.

**Solution:** Critical-severity alerts for production failures + automatic alert resolution when rollback succeeds.

**Impact:**
- Immediate escalation for production issues
- Automatic rollback reduces downtime
- Auto-resolution when rollback succeeds or next deployment succeeds
- Full deployment context for quick remediation

### How to Trigger

**Option 1: Master Trigger (Recommended)**
1. Navigate to **Actions → Demo Trigger**
2. Click "Run workflow"
3. Select `deployment-failure` from dropdown
4. Click "Run workflow"

**Option 2: Direct Trigger**
1. Navigate to **Actions → Deploy to Production**
2. Click "Run workflow"
3. Select `production` environment
4. Select `failure` from the deployment outcome dropdown
5. Click "Run workflow"

**Option 3: Automatic (Real Usage)**
- Production deployment fails naturally
- GitHub creates `deployment_status` event with state=failure
- Alert triggers automatically

### What Happens

**Timeline:**
1. **T+0s:** Deployment workflow starts
2. **T+30s:** Deployment fails on health check
3. **T+32s:** Critical alert created in incident.io
4. **Later:** When a successful deployment to production runs, the alert auto-resolves

**Initial Alert:**
```
Title: Production Deployment Failed: [your-repo]
Severity: Critical
Status: Firing
Deduplication Key: deploy-production

Description:
🚨 CRITICAL: Production deployment has failed and requires immediate attention.

Environment: production
Status: failure
Deployed by: octocat
Branch: main
Commit: abc123def456

[View Deployment](link)

Immediate Actions:
1. Review deployment logs for errors
2. Assess if rollback is needed
3. Check production health metrics
4. Notify on-call team if customer impact detected

Rollback Available: Yes - run `./scripts/rollback.sh`

Custom Fields:
- service: payment-api
- team: payments-team
- environment: production
- deployment_id: 123456789
- deployed_by: octocat
- requires_immediate_response: true
```

**Resolution:**
When a successful deployment to production runs later, the alert automatically resolves using the same deduplication key (`deploy-production`).

### Key Features Demonstrated

1. **Critical Severity for Production**
   ```yaml
   severity: "critical"
   ```
   Production failures get highest priority.

2. **Environment Filtering**
   ```yaml
   if: |
     steps.deploy.outcome == 'failure' &&
     inputs.environment == 'production'
   ```
   Only alerts on production deployments, not staging. Uses native GitHub Actions conditionals.

3. **Auto-Resolution**
   ```yaml
   alert-status: "resolved"
   deduplication-key: "deploy-{{environment}}"
   ```
   Same deduplication key links firing and resolution. Uses environment instead of commit SHA to allow any successful deployment to resolve the alert.

### Verification Steps

1. ✅ Initial alert has critical severity
2. ✅ Alert includes deployment metadata (environment, commit)
3. ✅ Alert resolves when next successful deployment runs (same dedup key)
4. ✅ Final status in incident.io is "Resolved"

### Real-World Integration

For real deployments, integrate with your deployment tool:

**Example: Vercel**
```yaml
- name: Deploy to Vercel
  id: deploy
  uses: amondnet/vercel-action@v20

- name: Create deployment status
  uses: actions/github-script@v7
  with:
    script: |
      await github.rest.repos.createDeploymentStatus({
        state: '${{ steps.deploy.outcome }}',
        environment: 'production'
      });
```

**Example: AWS ECS**
```yaml
- name: Deploy to ECS
  id: deploy
  uses: aws-actions/amazon-ecs-deploy-task-definition@v1

- name: Report deployment status
  # Creates deployment_status event for incident.io action
```

---

## Scenario 3: Critical Pull Request

### Overview

**Duration:** 1 minute

Demonstrates alerts for PRs labeled as critical, hotfix, urgent, or security that need immediate review.

### Customer Value Proposition

**Problem:** Urgent PRs get lost in the noise and block production fixes. Teams have no SLA enforcement for critical reviews.

**Solution:** Instant alerts when PRs are labeled as critical, with direct links and SLA expectations.

**Impact:**
- Urgent fixes don't get missed
- SLA enforcement (1 hour review time)
- Context-rich notifications (PR details, labels)
- Unblocks production faster

### How to Trigger

**Option 1: Automated Demo Trigger (Recommended)**
1. Go to [Actions → Demo Trigger](../../actions/workflows/demo-trigger.yml)
2. Click "Run workflow"
3. Select "critical-pr" scenario
4. Click "Run workflow"
5. Automated workflow creates a PR with "critical" label
6. Alert triggers automatically

**Or use CLI:**
```bash
gh workflow run demo-trigger.yml -f demo_scenario=critical-pr
```

**Option 2: Manual PR Creation with Label**
1. Create a new branch
2. Make a small change
3. Create pull request
4. Add label: `hotfix` or `critical` or `urgent` or `security`
5. Alert triggers automatically

**Option 3: GitHub CLI**
```bash
# Create and label in one command
gh pr create \
  --title "Hotfix: Fix critical payment processing bug" \
  --body "Emergency fix for production issue affecting customers" \
  --label hotfix \
  --base main
```

**Option 4: Add Label to Existing PR**
1. Open any existing PR
2. Add label: `critical`, `hotfix`, `urgent`, or `security`
3. Alert triggers immediately

### What Happens

**Expected Alert:**
```
Title: Critical PR Requires Review: Fix critical payment processing bug
Severity: Error
Status: Firing
Deduplication Key: critical-pr-42-[repo]

Description:
⚠️ A critical pull request needs immediate review to unblock production work.

PR: #42 (link) - Fix critical payment processing bug
Author: octocat
Labels: hotfix, bug
Status: open

Why this is critical:
Blocking production work or contains a hotfix for a live issue.

SLA: Please review within 1 hour

Review Checklist:
- [ ] Code quality and standards
- [ ] Test coverage
- [ ] Security implications
- [ ] Performance impact
- [ ] Breaking changes

Custom Fields:
- pr_number: 42
- pr_url: https://github.com/...
- author: octocat
- service: payment-api
- team: payments-team
- requires_urgent_review: true
```

### Key Features Demonstrated

1. **Label-Based Triggering**
   ```yaml
   if: |
     contains(github.event.pull_request.labels.*.name, 'critical') ||
     contains(github.event.pull_request.labels.*.name, 'hotfix')
   ```
   Only triggers for specific labels.

2. **Review Checklist**
   Provides structure for reviewers.

4. **SLA Communication**
   Sets clear expectation (1 hour review).

5. **Auto-Resolution**
   When a critical PR is closed or merged, the alert automatically resolves:
   ```yaml
   resolve-critical-pr-alert:
     if: |
       github.event.action == 'closed' && (
         contains(github.event.pull_request.labels.*.name, 'critical') ||
         contains(github.event.pull_request.labels.*.name, 'hotfix')
       )
   ```
   Uses the same deduplication key to match and resolve the original alert.

### Trigger Labels

Any of these labels will trigger an alert:
- `critical`
- `hotfix`
- `urgent`
- `security`

### Verification Steps

1. ✅ Alert appears when PR is labeled
2. ✅ Alert includes PR number and title
3. ✅ Direct link to PR works
4. ✅ Labels are listed in alert
5. ✅ Custom fields include PR metadata
6. ✅ Alert auto-resolves when PR is closed or merged

### Real-World Workflow

**Typical Usage:**
1. Developer creates emergency fix
2. Creates PR and adds `hotfix` label
3. Alert fires → pings on-call reviewer
4. Reviewer sees SLA (1 hour)
5. PR gets fast-tracked review
6. PR is merged to production
7. Alert automatically resolves (no manual cleanup needed)

**Integration with Slack:**
Configure incident.io to post critical PR alerts to Slack channel for immediate visibility.

---

## Scenario 4: Custom Business Logic

### Overview

**Duration:** 1-2 minutes

Demonstrates integration of custom health checks and business logic into incident workflow.

### Customer Value Proposition

**Problem:** Teams have custom monitoring (data quality, backups, SLA checks) in separate systems, causing fragmented incident response.

**Solution:** Integrate custom checks into incident.io workflow using custom trigger type.

**Impact:**
- Unified incident management
- Custom monitoring gets same routing and escalation
- Auto-resolution when checks pass
- Business-specific context in alerts

### How to Trigger

**Option 1: Master Trigger (Recommended)**
1. Navigate to **Actions → Demo Trigger**
2. Click "Run workflow"
3. Select `data-quality-failure` from dropdown
4. Click "Run workflow"

**Option 2: Direct Trigger**
1. Navigate to **Actions → Data Quality Check**
2. Click "Run workflow"
3. Select "failure" from the dropdown (to trigger failure)
4. Click "Run workflow"

### What Happens

**Timeline:**
1. **T+0s:** Data quality check workflow starts
2. **T+20s:** Check script runs and detects 5 errors
3. **T+25s:** Script exits with code 1 (failure)
4. **T+30s:** Alert created in incident.io
5. **Later:** Check passes → alert auto-resolves

**Expected Alert:**
```
Title: Data Quality Check Failed - Production Database Integrity
Severity: Error
Status: Firing

Description:
🔍 Automated data quality checks have detected issues in production data.

Check Type: Production Database Integrity
Severity: High
Error Count: 5
Warning Count: 12
Repository: [repo]
Run Time: 2024-01-15T10:30:00Z

Issues Detected:
- Database integrity violations
- Orphaned payment records
- Invalid state transitions

Action Required:
1. Review data quality report in workflow logs
2. Identify root cause of data inconsistencies
3. Implement fixes and data cleanup
4. Re-run validation to confirm resolution

Impact: May affect payment processing accuracy

Custom Fields:
- check_type: data_quality
- error_count: 5
- warning_count: 12
- service: payment-api
- team: data-engineering
- automated_check: true
```

### Key Features Demonstrated

1. **Conditional Alerting**
   ```yaml
   if: steps.quality-check.outcome == 'failure'
   ```
   Only alerts when check fails, not on success.

2. **Auto-Resolution**
   ```yaml
   if: steps.quality-check.outcome == 'success'
   alert-status: "resolved"
   ```
   Clears alert when checks pass again.

### Custom Check Script

The demo includes `scripts/data-quality-check.sh`:

```bash
#!/bin/bash

# Check 1: Database integrity
# Check 2: Payment records validation
# Check 3: Account balance consistency
# Check 4: Transaction completeness
# Check 5: Referential integrity

if [ $ERRORS -gt 0 ]; then
  exit 1  # Triggers alert
else
  exit 0  # Resolves alert
fi
```

### Real-World Examples

**Example 1: Database Backup Validation**
```yaml
- name: Validate backup
  id: backup
  run: ./scripts/validate-backup.sh

- name: Alert on backup failure
  if: steps.backup.outcome == 'failure'
  uses: incident-io/github-action@v1
  with:
    alert-title: "Database Backup Failed"
    alert-description: |
      Backup Size: ${{ steps.backup.outputs.size }}
      Backup Duration: ${{ steps.backup.outputs.duration }}
```

**Example 2: SLA Breach Detection**
```yaml
- name: Check API latency
  id: latency
  run: ./scripts/check-latency.sh

- name: Alert on SLA breach
  if: steps.latency.outputs.p95 > 1000
  uses: incident-io/github-action@v1
  with:
    alert-title: "API Latency SLA Breached"
    severity: "critical"
    alert-description: |
      P95 Latency: ${{ steps.latency.outputs.p95 }}ms
      P99 Latency: ${{ steps.latency.outputs.p99 }}ms
```

### Verification Steps

1. ✅ Alert includes dynamic variables in description
2. ✅ Custom fields include check metadata
3. ✅ Routes to data-engineering team
4. ✅ Alert resolves when check passes

---

## Summary Comparison

| Scenario | Trigger | Severity | Key Feature | Customer Value |
|----------|---------|----------|-------------|----------------|
| CI Failure | workflow_run | Error | Auto-resolution on success | Prevent broken deploys, auto-cleanup |
| Deployment | deployment_status | Critical | Auto-resolution + rollback | Clean incident dashboard, fast recovery |
| Critical PR | PR labeled | Error | Label filtering | Fast-track urgent reviews |
| Custom Logic | Custom script | Error | Custom integration | Unified monitoring |

---

## Next Steps

1. Run all demos to verify setup
2. Customize workflows for your teams
3. Configure incident.io catalog routing
4. Set up workflow automations
5. Record demo video using [DEMO_GUIDE.md](DEMO_GUIDE.md)

## Support

Questions? See [SETUP.md](SETUP.md) troubleshooting section or contact [support@incident.io](mailto:support@incident.io).
