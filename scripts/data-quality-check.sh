#!/bin/bash

echo "========================================="
echo "Running Data Quality Checks"
echo "========================================="
echo ""

ERRORS=0
WARNINGS=0

# Check 1: Database Integrity
echo "Check 1/5: Database integrity..."
sleep 1
if [ "$CHECK_OUTCOME" = "failure" ]; then
  echo "✗ Found 2 orphaned payment records"
  ERRORS=$((ERRORS + 2))
else
  echo "✓ Database integrity OK"
fi
echo ""

# Check 2: Payment Records Validation
echo "Check 2/5: Payment records validation..."
sleep 1
if [ "$CHECK_OUTCOME" = "failure" ]; then
  echo "✗ Found 3 invalid state transitions"
  ERRORS=$((ERRORS + 3))
else
  echo "✓ Payment records valid"
fi
echo ""

# Check 3: Account Balance Consistency
echo "Check 3/5: Account balance consistency..."
sleep 1
if [ "$CHECK_OUTCOME" = "failure" ]; then
  echo "⚠ Found 5 accounts with minor balance discrepancies"
  WARNINGS=$((WARNINGS + 5))
else
  echo "✓ Account balances consistent"
fi
echo ""

# Check 4: Transaction Completeness
echo "Check 4/5: Transaction completeness..."
sleep 1
if [ "$CHECK_OUTCOME" = "failure" ]; then
  echo "⚠ Found 7 incomplete transaction records"
  WARNINGS=$((WARNINGS + 7))
else
  echo "✓ All transactions complete"
fi
echo ""

# Check 5: Referential Integrity
echo "Check 5/5: Referential integrity..."
sleep 1
echo "✓ Referential integrity maintained"
echo ""

# Summary
echo "========================================="
echo "Data Quality Check Summary"
echo "========================================="
echo ""
echo "Total Checks: 5"
echo "Errors: $ERRORS"
echo "Warnings: $WARNINGS"
echo ""

if [ $ERRORS -gt 0 ]; then
  echo "Status: FAILED"
  echo ""
  echo "Critical Issues Detected:"
  echo "- $ERRORS database integrity violations"
  echo "- Payment processing may be affected"
  echo ""
  echo "Action Required:"
  echo "1. Review detailed logs for affected records"
  echo "2. Identify root cause of data inconsistencies"
  echo "3. Implement fixes and data cleanup"
  echo "4. Re-run validation to confirm resolution"
  echo ""
  exit 1
elif [ $WARNINGS -gt 0 ]; then
  echo "Status: PASSED WITH WARNINGS"
  echo ""
  echo "⚠ $WARNINGS warnings found - review recommended"
  echo ""
  exit 0
else
  echo "Status: PASSED"
  echo ""
  echo "✓ All data quality checks passed successfully"
  echo ""
  exit 0
fi
