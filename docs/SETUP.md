# Setup Instructions

Complete guide to setting up the incident.io GitHub Action demo repository.

**New to this demo?** See the [README](../README.md) for an overview of what this demo demonstrates and the use cases it showcases.

## ⚠️ Important: You Must Fork This Repository

**This repository is a template and cannot be used directly for demos.**

To run the demo workflows, you MUST:
1. **Fork this repository to your personal GitHub account**
2. **Create your own incident.io API keys and alert sources**
3. **Add secrets to YOUR forked repository** (you cannot add secrets to this repository)
4. **Generate your own GitHub Personal Access Token**

Without these steps, the workflows will not run and you cannot trigger demos or test the integration.

## Prerequisites

- **Personal GitHub account** (not the incident-io organization account)
- **incident.io account** with admin or API access
- **incident.io subscription** (free trial available)

## Step 1: Fork This Repository to Your Personal Account

**⚠️ This is the most critical step - you cannot skip this.**

You need your own copy of this repository where you have full admin access to add secrets and trigger workflows.

**How to fork to your personal account:**
1. Click the **"Fork"** button in the top-right corner of this repository page
3. In the "Owner" dropdown, select **your personal username** (not incident-io or any organization)
4. Keep the repository name as `github-action-demo`
5. Click **"Create fork"**
6. Wait for GitHub to complete the fork (this takes a few seconds)
7. You will be redirected to your new forked repository at `github.com/YOUR_USERNAME/github-action-demo`

**Verify you have the correct repository:**
- ✅ The repository URL should show **your personal username** (e.g., `github.com/YOUR_USERNAME/github-action-demo`)
- ✅ Below the repository name, you should see "forked from incident-io/github-action-demo"
- ✅ You should see a "Settings" tab in the repository navigation
- ✅ Under Settings, you can access "Secrets and variables → Actions"

**If you don't see Settings:** You're viewing the wrong repository. Navigate to `github.com/YOUR_USERNAME/github-action-demo`.

## Step 2: Set Up Repository Labels

**⚠️ Important:** The "critical" label is required for the Critical Pull Request demo scenario. This label is not automatically created when you fork the repository.

**Create the critical label:**

1. **Enable Issues if not already enabled:**
   - In your forked repository, go to the **Settings** tab
   - Click **"General"** in the left sidebar
   - Scroll down to the **"Features"** section
   - Check the box for **"Issues"** (this enables Issues immediately)

2. **Create the label:**
   - Go to the **Issues** tab in your repository (in the main navigation bar)
   - Click **"Labels"** (next to Milestones)
   - Click **"New label"**
   - Configure the label:
     - **Label name:** `critical`
     - **Description:** `Critical PR requiring immediate attention`
     - **Color:** Choose red (e.g., `#d73a4a` or `#b60205`)
   - Click **"Create label"**

**Why this is needed:**
- The Critical PR demo scenario (Step 8) automatically adds this label to pull requests
- Without this label, the `critical-pr` demo will fail when attempting to create a PR with the critical label
- The label is used to trigger urgent PR alerts in incident.io

**Note:** Issues can be disabled after creating the label. The label will remain available for pull requests.

## Step 3: Create Alert Source in incident.io

1. Log in to [incident.io](https://app.incident.io)
2. Navigate to **Settings → Alerts**
3. Click the "+" button above the sources list
4. Select "HTTP" as the source type. Enter "GitHub Action" as the source's unique name.
   Use "Default" as the type of HTTP source.
5. Click **"Continue"**
6. **Copy the Alert Source ID** (format: `01ABCD...`)
7. **Copy the API Key** (shown as a bearer token)
8. Click **"Continue"**
8. Store both securely

## Step 4: Add GitHub Secrets to Your Forked Repository

1. In your forked repository, navigate to **Settings → Secrets and variables → Actions**
2. Click **"New repository secret"**
3. Add the following secrets:

**Secret 1: INCIDENT_IO_API_KEY**
- Name: `INCIDENT_IO_API_KEY`
- Value: [Paste your API key (bearer token) from Step 2]
- Click "Add secret"

**Secret 2: INCIDENT_IO_ALERT_SOURCE_ID**
- Name: `INCIDENT_IO_ALERT_SOURCE_ID`
- Value: [Paste your alert source ID from Step 3]
- Click "Add secret"

## Step 5: Add Personal Access Token (PAT)

The Demo Trigger workflow needs a Personal Access Token to create pull requests that trigger other workflows. The default `GITHUB_TOKEN` cannot trigger workflows for security reasons.

**Create a fine-grained PAT:**
1. Go to [GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens](https://github.com/settings/tokens?type=beta)
2. Click **"Generate new token"**
3. Configure the token:
   - **Token name:** `incident-io-demo-workflow`
   - **Expiration:** 90 days (or custom)
   - **Repository access:** Select "Only select repositories"
   - Choose: `github-action-demo` (or your fork name)
4. Under **"Repository permissions"**, set:
   - **Contents:** Read and write
   - **Pull requests:** Read and write
5. Click **"Generate token"**
6. **Copy the token immediately** (you won't be able to see it again)

**Add the token as a repository secret:**
1. In your forked repository, navigate to **Settings → Secrets and variables → Actions**
2. Click **"New repository secret"**
3. Add:
   - Name: `PAT_TOKEN`
   - Value: [Paste the token you just created]
   - Click "Add secret"

**Why this is needed:**
- GitHub Actions using the default `GITHUB_TOKEN` cannot trigger other workflows
- The PAT allows the Demo Trigger to create PRs that properly trigger the CI workflow

## Step 6: Verify Secrets

In your forked repository, navigate to **Settings → Secrets and variables → Actions**.

Your secrets page should show:
```
INCIDENT_IO_API_KEY          Updated X seconds ago
INCIDENT_IO_ALERT_SOURCE_ID  Updated X seconds ago
PAT_TOKEN                    Updated X seconds ago
```

## Step 7: Verify Action Reference

All workflows in your forked repository already reference the published action:

```yaml
uses: incident-io/github-action@v1
```

No changes needed. This references the latest stable v1.x release.

## Step 8: Test the Integration

**📝 Forked Repositories:** When you first navigate to the Actions tab, GitHub may display a warning that workflows aren't enabled. Click the "I understand my workflows, go ahead and enable them" button to proceed.

### 8.1 Run Initial Test

1. Navigate to **Actions** tab in your forked repository
2. Click **"Demo Trigger"** workflow
3. Click **"Run workflow"** dropdown
4. Select scenario: **`trigger-ci-alert`**
5. Click **"Run workflow"**

### 8.2 Verify Alert Creation

1. Switch to your **incident.io dashboard**
2. Navigate to **Alerts** page
3. Within 30-60 seconds, you should see:
   - Alert title: "CI Pipeline Failed in [your-repo]"
   - Severity: Error
   - Status: Firing

### 8.3 Verify Alert Details

Click on the alert to inspect:
- ✅ Description includes workflow details
- ✅ Direct link to workflow run works
- ✅ Custom fields visible (service, team)
- ✅ Deduplication key shown

### 8.4 Verify Auto-Resolution (Optional)

The alert will remain in a "Firing" state because the CI is intentionally broken. To test auto-resolution:

1. Navigate to **Actions → Demo Trigger**
2. Click **"Run workflow"** and select scenario: **`resolve-ci-alert`**
3. Wait ~60-90 seconds for CI to pass
4. Refresh your incident.io Alerts page - the alert status should change to **"Resolved"**

**✅ Success looks like:**
- Alert appears in incident.io Alerts page within 30-60 seconds
- Alert title: "CI Pipeline Failed in [your-repo-name]"
- Alert severity: Error
- Alert status: Firing (until you run resolve-ci-alert)
- After running resolve-ci-alert, alert status changes to "Resolved" automatically
- No errors in the workflow logs

**❌ If alert doesn't appear:**
- Check workflow logs in the Actions tab for validation errors
- Verify secrets are configured correctly (see Step 6)
- Check you're watching the correct incident.io alert source
- Verify the API key hasn't expired and alert source is active

## Step 9: Run Additional Demo Scenarios

Run each demo scenario individually to showcase different use cases:

**Available scenarios:**
- **trigger-ci-alert** - Creates a PR with failing tests to demonstrate CI failure alerting
- **resolve-ci-alert** - Fixes the failing tests to demonstrate auto-resolution
- **deployment-failure** - Simulates a production deployment failure
- **deployment-success** - Simulates a successful deployment (for auto-resolution demo)
- **critical-pr** - Creates a PR with a critical label to demonstrate urgent PR alerting
- **data-quality-failure** - Simulates a data quality check failure
- **data-quality-success** - Simulates a successful data quality check (for auto-resolution demo)

**To run additional demos:**
1. Navigate to **Actions → Demo Trigger**
2. Click **"Run workflow"**
3. Select the desired scenario from the dropdown
4. Click **"Run workflow"**
5. Watch your incident.io dashboard for the alert

## Step 10: Customize for Your Use Case

### 10.1 Update Custom Fields

Edit workflow files to match your incident.io catalog:

```yaml
custom-fields: |
  {
    "service": "your-service-name",    # Match your catalog
    "team": "your-team-name",          # Match your catalog
    "environment": "production"
  }
```

Files to edit:
- `.github/workflows/alert-ci-failures.yml`
- `.github/workflows/deployment.yml`
- `.github/workflows/alert-critical-pr.yml`
- `.github/workflows/custom-health-check.yml`

### 10.2 Adjust Event Filters

To filter alerts to specific branches, add branch filtering using native GitHub Actions conditionals:

```yaml
jobs:
  alert:
    # Optional: Filter by branch using native GitHub Actions conditionals
    if: |
      github.event.workflow_run.conclusion == 'failure' && (
        github.event.workflow_run.head_branch == 'main' ||
        github.event.workflow_run.head_branch == 'production'
      )
```

Uses native GitHub Actions filtering for better performance.

### 10.4 Customize Deduplication Keys

Adjust deduplication to match your workflow:

```yaml
# Per branch (enables auto-resolution when CI succeeds)
deduplication-key: "ci-failure-{{repo}}-{{headBranch}}"

# Per environment (enables auto-resolution when deployment succeeds)
deduplication-key: "deploy-{{environment}}"

# Per security issue type
deduplication-key: "security-{{alertType}}-{{repo}}"
```

## Troubleshooting

### Problem: No alerts appearing in incident.io

**Check:**
1. ✅ API key (bearer token) is correct
2. ✅ Alert source ID is correct
3. ✅ Secrets are named exactly as shown (case-sensitive)
4. ✅ GitHub Actions workflow completed successfully
5. ✅ Check workflow logs for error messages

**Common causes:**
- Wrong secret names (must be exact)
- API key (bearer token) expired or revoked
- Alert source deleted or deactivated
- Event filters too restrictive

**How to debug:**
1. Go to **Actions** tab
2. Click the failed workflow run
3. Click the alert step
4. Check for error messages in logs

### Problem: Alert not being created

**Check:**
1. Review job `if` conditionals in workflow
2. Check that job conditions are met (e.g., workflow_run.conclusion == 'failure')

**Note:** If you added custom branch filtering, review those conditions to ensure they match your branch names.

### Problem: Too many duplicate alerts

**Solution:** Add or improve deduplication:
```yaml
deduplication-key: "${{ github.repository }}-${{ github.workflow }}-${{ github.ref }}"
```

### Problem: Workflows not triggering

**Check:**
1. ✅ GitHub Actions enabled for repository
2. ✅ Workflow files in `.github/workflows/` directory
3. ✅ YAML syntax is valid
4. ✅ Event triggers are correct

**Test manually:**
```bash
# Validate YAML
yamllint .github/workflows/*.yml

# Test workflow dispatch
gh workflow run 00-demo-trigger.yml
```

### Problem: Demo Trigger creates PR but CI doesn't run

**Symptom:** The Demo Trigger workflow successfully creates a pull request, but the CI workflow doesn't start automatically.

**Cause:** Missing or invalid `PAT_TOKEN` secret. The default `GITHUB_TOKEN` cannot trigger workflows from PRs it creates (GitHub security feature).

**Solution:**
1. Verify `PAT_TOKEN` secret exists with correct permissions:
   - Contents: Read and write
   - Pull requests: Read and write
2. Check the PAT hasn't expired
3. Confirm the workflow uses `secrets.PAT_TOKEN`, not `secrets.GITHUB_TOKEN`

See Step 5 for detailed PAT setup instructions.

### Problem: Rate limiting

If you see rate limit errors:

1. **Increase deduplication** - Reduce unique alerts
2. **Add stricter filters** - Only alert on critical events
3. **Contact incident.io support** - Request limit increase

## Next Steps

1. ✅ Run full demo suite
2. ✅ Customize workflows for your teams
3. ✅ Configure incident.io catalog routing
4. ✅ Set up workflow automations in incident.io
5. ✅ Record demo video using [DEMO_GUIDE.md](DEMO_GUIDE.md)
6. ✅ Share with your team

## Support

**incident.io Resources:**
- [Documentation](https://docs.incident.io)
- [API Reference](https://api-docs.incident.io)
- [Support](mailto:support@incident.io)

**GitHub Action Resources:**
- [Action Repository](https://github.com/incident-io/github-action)
- [Action README](https://github.com/incident-io/github-action#readme)
- [GitHub Issues](https://github.com/incident-io/github-action/issues)

**Demo Repository:**
- [Detailed Scenarios](SCENARIOS.md)
- [Demo Recording Guide](DEMO_GUIDE.md)
