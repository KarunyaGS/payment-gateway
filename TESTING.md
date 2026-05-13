# Testing Guide - Payment Gateway

## Manual Testing Scenarios

### 1. Form Validation
```
✓ Empty form → All errors visible: "Field is required"
✓ Enter "Jo" → Name error: "Must be at least 3 characters"
✓ Enter "John Doe" → Name valid ✓

✓ Empty card → Card error: "Must be 16 digits"
✓ Enter "4242 4242 4242 424" (15 dig) → Error
✓ Enter "4242 4242 4242 4242" (16 dig) → Valid ✓

✓ Empty expiry → Expiry error: "Required"
✓ Enter "01/20" (past) → Error: "Card has expired"
✓ Enter "12/26" (future) → Valid ✓

✓ Empty CVV → CVV error: "Required"
✓ Enter "12" (2 dig) → Error: "Must be 3 digits"
✓ Enter "123" (3 dig) → Valid ✓

✓ Empty amount → Amount error: "Required"
✓ Enter "0" → Error: "Enter a valid amount"
✓ Enter "1000" → Valid ✓
```

### 2. Card Type Detection
```
Visa:       4242 4242 4242 4242 → Badge shows "VISA"
Mastercard: 5555 5555 5555 4444 → Badge shows "MC"
Amex:       3782 822463 10005 → Badge shows "AMEX" (+ note: CVV needs 4 digits)
Unknown:    6011 1111 1111 1117 → No badge
```

### 3. Payment Flow - Success
```
1. Fill all fields correctly
2. Pay Now button becomes ENABLED
3. Click "Pay Now"
4. See "Processing Payment" screen with spinner
5. After ~2 seconds, see "Payment Successful!" screen
6. Click "Make Another Payment"
7. Form resets to empty
8. History shows new transaction with "success" status
```

### 4. Payment Flow - Failure & Retry
```
1. Fill form and submit
2. Get "Payment Failed" screen with reason (e.g., "Insufficient funds")
3. See "Attempt 1 of 3" indicator
4. Click "Retry Payment (2 attempts left)"
5. Processing screen appears
6. Fails again
7. See "Attempt 2 of 3"
8. Click retry again
9. Fails 3rd time
10. See "Attempt 3 of 3" with red "Maximum attempts reached" message
11. "Retry Payment" button is now DISABLED
12. Only "Start Over" available
```

### 5. Payment Flow - Timeout
```
1. Submit form
2. Wait 6+ seconds
3. See "Request Timed Out" screen
4. Try retry
5. Can retry up to 3 times before max attempts
```

### 6. Transaction History Persistence
```
1. Make 3 payments (mix of success/fail/timeout)
2. History shows all 3 with correct statuses
3. Refresh the page (F5)
4. History is still visible (localStorage working!)
5. Click on any transaction to see details:
   - Transaction ID
   - Total Attempts
   - Failure Reason (if failed)
```

### 7. Card Number Formatting
```
Typing: 4242424242424242
Display: 4242 4242 4242 4242 ✓

Typing: 378282246310005 (Amex - 15 digits)
Display: 4782 282246 31000 ✓
```

## Responsive Testing

### Mobile (375px)
```
✓ Form stacks vertically
✓ Card preview is full width
✓ History panel moves below form
✓ All text readable
✓ Buttons clickable with thumb
✓ No horizontal scroll
```

### Desktop (1280px+)
```
✓ Form on left (60% width)
✓ History on right (40% width)
✓ Side-by-side layout
✓ All fields visible without scroll
✓ Balanced spacing
```

### Tablet (768px)
```
✓ Intermediate layout
✓ Form readable
✓ History visible but narrow
```

## Accessibility Testing

### Keyboard Navigation
```
Tab through form:
1. Cardholder Name (receives focus)
2. Card Number (receives focus)
3. Expiry (receives focus)
4. CVV (receives focus)
5. Amount (receives focus)
6. Currency selector (receives focus)
7. Pay Now button (receives focus, press Enter to submit)

Tab through error states:
- Error message becomes visible and associated
- aria-describedby links input to error
```

### Screen Reader Testing (NVDA/JAWS)
```
When form error appears:
- Input announces as "invalid"
- Error message read: "Cardholder name is required"
- Field name + error announced together

When payment processes:
- aria-live="polite" announces: "Processing Payment"

When payment completes:
- Focus moves to result heading
- Heading announced first
- Result message read
```

### Visual Testing
```
✓ Labels visible above all inputs
✓ Focus ring clearly visible (blue outline)
✓ Errors in red with clear text
✓ Success in green
✓ Failure in red
✓ Button states visible (disabled = dimmed)
✓ Card preview colors distinct per type
```

## API Testing (Gateway Simulation)

### Expected Outcomes
```
Submit payment 100 times (locally):
- ~60 successes
- ~25 failures
- ~15 timeouts

Each outcome correctly categorized
```

### Failure Reasons
```
Random selection from:
- "Insufficient funds"
- "Card declined"
- "Invalid card details"

Each reason should appear in result screen
```

## Browser Compatibility

| Browser | Status | Notes |
|---------|--------|-------|
| Chrome  | ✓      | Full support |
| Firefox | ✓      | Full support |
| Safari  | ✓      | Full support |
| Edge    | ✓      | Full support |
| IE 11   | ✗      | Not supported (uses ES2017+) |

## Performance Checklist

```
✓ Form validates instantly (no lag)
✓ Animations smooth (60 fps)
✓ Page load < 2 seconds
✓ localStorage writes fast
✓ No console errors
✓ Memory doesn't leak on repeated submissions
✓ AbortController cleanup works
```

## Known Limitations & Workarounds

- Card details shown in form (no actual encryption)
  - Workaround: This is a demo; add encryption in production
  
- No rate limiting (unlimited retries possible with new txn ID)
  - Workaround: Server enforces rate limiting in production
  
- No backend validation
  - Workaround: Backend validates/sanitizes all inputs in production
