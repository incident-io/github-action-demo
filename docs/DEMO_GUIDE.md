# Demo Video Recording Guide

Step-by-step script for recording a compelling demo video of the incident.io GitHub Action.

## Recording Setup

### Technical Requirements

- **Resolution:** 1920x1080 (Full HD)
- **Frame Rate:** 30 fps
- **Browser Zoom:** 125% (for better visibility)
- **Recording Tool:** Loom, OBS Studio, or macOS Screen Recording
- **Audio:** Clear microphone, quiet environment
- **Target Length:** 10-12 minutes

### Pre-Recording Checklist

- [ ] Clear browser cache and cookies
- [ ] Close unnecessary browser tabs and windows
- [ ] Disable browser notifications
- [ ] Set browser to fullscreen mode (F11)
- [ ] Test audio levels
- [ ] Prepare two browser windows:
  - Window 1: GitHub repository (full screen)
  - Window 2: incident.io dashboard (full screen)
- [ ] Practice switching between windows (Cmd+Tab or Alt+Tab)
- [ ] Run demo trigger once to ensure it works

## Demo Script

### Part 1: Introduction (60 seconds)

**[Open with GitHub repository README visible]**

**Script:**
"Hi team! Today I'm going to show you the incident.io GitHub Action - a powerful integration that automatically creates alerts from your CI/CD pipeline, deployments, and security scans, flowing them directly into your incident management workflow.

This demo repository simulates a real payment processing API, and I'll show you five different scenarios where this integration provides immediate value."

**[Scroll down README to show use cases list]**

"We'll cover:
1. CI pipeline failures
2. Production deployment failures with automatic rollback
3. Critical pull requests
4. Custom business logic like data quality checks

Let's jump in!"

### Part 2: CI Pipeline Failure (2 minutes)

**[Navigate to Actions tab]**

**Script:**
"First, let's see what happens when our CI pipeline fails. This is a common scenario - someone pushes code that breaks the tests on our main branch."

**[Click on "Demo Trigger" workflow]**

"I'm going to use our master demo trigger to simulate a CI failure."

**[Click "Run workflow"]**
**[Select "trigger-ci-alert" from dropdown]**
**[Click "Run workflow" button]**

"The workflow is now running..."

**[Wait 5-10 seconds, then switch to incident.io dashboard]**

**Script:**
"Let's switch to our incident.io dashboard and watch for the alert."

**[Wait for alert to appear - should be 20-30 seconds]**

**Script:**
"There it is! Within seconds, we have an alert titled 'CI Pipeline Failed' with error severity."

**[Click on the alert to open details]**

**Script:**
"Notice what's included:
- Direct link to the failed workflow run - one click to see the logs
- Which branch failed - in this case, main
- Who triggered it
- The commit SHA
- And most importantly, these custom fields..."

**[Hover over or point to custom fields]**

**Script:**
"...which route this alert to the payments team automatically via incident.io's catalog. No manual triage needed.

Also notice this deduplication key - if the workflow fails multiple times, we won't get spammed with duplicate alerts. They'll all group together.

And here's something powerful - when someone fixes the issue and CI succeeds again on the same branch, the alert automatically resolves itself. No manual cleanup needed."

**Customer Value Statement:**
"This means your team gets immediate notification when builds break on critical branches, with all the context they need to fix it quickly, and automatic resolution when the issue is fixed. No more broken code reaching production, and no manual alert cleanup."

### Part 3: Production Deployment Failure with Auto-Rollback (2.5 minutes)

**[Switch back to GitHub Actions]**

**Script:**
"Now let's look at a more critical scenario - a production deployment failure. This is where the auto-resolution feature really shines."

**[Navigate to "Demo Trigger" workflow]**
**[Click "Run workflow"]**
**[Select "deployment-failure"]**
**[Click "Run workflow"]**

**Script:**
"I'm triggering a production deployment that will fail..."

**[Click into the running workflow to show the deployment step]**

"You can see the deployment is running... and it's going to fail on the health check."

**[Switch to incident.io dashboard]**

**Script:**
"Back to incident.io - watch for the alert..."

**[Alert appears]**

"There! Critical severity - because this is production."

**[Click on alert]**

**Script:**
"The alert includes:
- Environment: production
- Deployment status: failure
- Who deployed it
- The commit that was being deployed

This is a critical alert that pages the on-call team immediately."

**[Switch back to GitHub Actions]**

"But here's where it gets interesting - let's look at what our workflow does next..."

**[Show the deployment workflow - point to rollback step]**

**Script:**
"Our workflow automatically triggers a rollback when the deployment fails. Watch this..."

**[Wait for rollback to complete]**

"The rollback is complete. Now let's go back to incident.io..."

**[Switch to incident.io dashboard]**

**Script:**
"And look - the alert is automatically resolved! The same action that created the alert also resolved it when the rollback succeeded."

**[Click on resolved alert to show resolution message]**

"This auto-resolution feature means less manual cleanup and a clearer picture of what's actually broken versus what's been fixed."

**Customer Value Statement:**
"Your team gets critical production issues escalated immediately with full context, and when the issue is resolved - either through rollback or a fix - the alert clears automatically. This reduces noise and keeps your incident dashboard clean."

### Part 4: Custom Business Logic (1.5 minutes)

**[Switch back to GitHub]**

**Script:**
"Finally, let's look at custom business logic. This is powerful because you can integrate any custom check or health monitor into your incident workflow."

**[Trigger "data-quality-failure" scenario]**

**Script:**
"I'm running a data quality check that validates our production database..."

**[Switch to incident.io]**

**Script:**
"And here's the alert."

**[Click on alert]**

**Script:**
"Notice these custom template variables - error count, warning count, check type. These are passed from our workflow script and rendered in the alert.

This means you can integrate your custom monitoring - database backups, data quality checks, SLA breaches, anything - into the same incident workflow your team already uses."

**Customer Value Statement:**
"No more separate tools for different types of monitoring. Everything flows through incident.io with the same routing, escalation, and workflow automation."

### Part 5: Critical PR Demo (30 seconds)

**[Navigate to Actions → Demo Trigger workflow]**

**Script:**
"One more quick demo - critical pull requests. Let me trigger the 'critical-pr' scenario."

**[Click Run workflow, select 'critical-pr', and run]**

"This automatically creates a PR labeled as 'critical' or 'hotfix', which triggers an alert so your team knows it needs immediate review. When the PR is closed or merged, the alert automatically resolves."

**[Show the workflow starting and/or the created PR]**

"This ensures urgent fixes don't get lost in the noise. Your team gets notified immediately when something needs fast-track review to unblock production, and there's no manual cleanup needed when the work is complete."

### Part 6: Demo the Master Trigger (30 seconds)

**[Navigate to Actions → Demo Trigger]**

**Script:**
"And to make demoing this easy, we've created a master trigger workflow. You can pick from any of the individual scenarios."

**[Show the dropdown options]**

"This makes it easy to demonstrate each use case independently while narrating the value to stakeholders."

### Part 7: Key Features Summary (1 minute)

**[Show README or prepared slide with feature list]**

**Script:**
"Let me quickly summarize the key features we've demonstrated:

1. **Event Filtering** - Only alert on specific branches, severities, or labels. No noise.

2. **Deduplication** - Prevent alert storms. Related events group together.

3. **Severity Mapping** - GitHub severities map to your organization's incident levels.

4. **Custom Fields** - Route alerts automatically to the right team via incident.io's catalog. No manual triage.

5. **Template Variables** - Dynamic content with full context. Direct links to logs, PRs, deployments.

6. **Auto-Resolution** - Alerts clear themselves when CI succeeds or deployments succeed. Keeps your dashboard clean.

All of this happens automatically. Your team just needs to set it up once."

### Part 8: Closing (30 seconds)

**[Switch to README or finish with incident.io dashboard view]**

**Script:**
"The incident.io GitHub Action gives you a single pane of glass for all your critical GitHub events - CI failures, deployments, and custom business logic.

Everything flows into your incident management workflow with full context, automatic routing, and smart deduplication.

The demo repository has everything you need to set this up - complete documentation, example workflows, and this master trigger for easy demos.

Questions? Links are in the description. Thanks for watching!"

**[End recording]**

## Post-Recording Checklist

- [ ] Review recording for audio quality
- [ ] Check that alerts are clearly visible
- [ ] Verify all key points were covered
- [ ] Add captions/subtitles if needed
- [ ] Add chapter markers:
  - 0:00 Introduction
  - 1:00 CI Pipeline Failures
  - 3:00 Deployment Failure & Auto-Rollback
  - 5:30 Custom Business Logic
  - 7:00 Critical PRs
  - 7:30 Summary
- [ ] Upload to your team's video platform
- [ ] Share link with stakeholders

## Tips for a Great Demo

### Do:
- ✅ Speak clearly and at a moderate pace
- ✅ Pause briefly between sections
- ✅ Use the mouse to point at specific UI elements
- ✅ Emphasize customer value, not just features
- ✅ Show real-world context (payment API example)
- ✅ Mention specific numbers (seconds to alert, # of alerts)

### Don't:
- ❌ Rush through sections
- ❌ Use filler words ("um", "uh", "like")
- ❌ Assume viewers know incident.io
- ❌ Skip explaining what they're seeing
- ❌ Forget to switch to incident.io dashboard
- ❌ Let alerts expire before showing them

## Troubleshooting During Recording

### Problem: Alert doesn't appear in incident.io

**Solution:**
- Pause the recording
- Check GitHub Actions logs
- Verify secrets are configured
- Re-trigger the workflow
- Resume recording

### Problem: Workflow takes too long

**Solution:**
- Edit the video to speed up waiting sections
- Or pause recording and resume when ready
- Maximum wait should be 60 seconds

### Problem: Made a mistake while speaking

**Solution:**
- Pause briefly
- Say the sentence again correctly
- Edit out the mistake in post-production

## Alternative: Silent Demo with Captions

If recording narration is challenging:

1. Record screen without audio
2. Add text overlays explaining each step
3. Add background music
4. Duration: 5-7 minutes

Use tools like:
- Descript
- ScreenFlow
- Camtasia

## Example Caption Text

**For CI Failure section:**
"CI pipeline fails on main branch → Alert fires in incident.io within 30s → Direct link to logs → Routes to payments team via custom fields"

**For Deployment section:**
"Production deployment fails → Critical alert fires → Automatic rollback executes → Alert auto-resolves when rollback succeeds"

**For Custom Logic section:**
"Data quality check runs → Failures detected → Alert created with custom variables → Routes to data engineering team"

Good luck with your demo recording!
