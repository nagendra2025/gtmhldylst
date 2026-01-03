# Local Testing Guide

## Step-by-Step Instructions to Test Locally

### Step 1: Verify Environment Variable ✅
Your `.env.local` file already has the Calendarific API key set. Good!

### Step 2: Install Dependencies (if needed)
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

You should see:
```
▲ Next.js 16.1.1
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

### Step 4: Test API Endpoints

Open these URLs in your browser:

#### Test 1: Get Holidays for a Country
```
http://localhost:3000/api/hldys?cntry=CA&yyyy=2024
```
Expected: HTML table showing holidays for Canada in 2024

#### Test 2: Get Holidays for Specific Date
```
http://localhost:3000/api/hldys?cntry=US&yyyy=2024&mm=7&dd=4
```
Expected: HTML table showing holidays in USA on July 4, 2024

#### Test 3: Get Today's Holidays (Multiple Countries)
```
http://localhost:3000/api/tdy?cntrys=ca,in,us
```
Expected: HTML tables showing today's holidays for Canada, India, and USA

#### Test 4: Get Supported Countries
```
http://localhost:3000/api/countries
```
Expected: HTML table showing all supported country codes

#### Test 5: Filter by Holiday Type
```
http://localhost:3000/api/hldys?cntry=IN&yyyy=2024&typ=national
```
Expected: Only national holidays for India in 2024

### Step 5: Test Error Handling

#### Invalid Country Code
```
http://localhost:3000/api/hldys?cntry=XYZ&yyyy=2024
```
Expected: Error message about invalid country code

#### Missing Required Parameter
```
http://localhost:3000/api/hldys?yyyy=2024
```
Expected: Error message about missing country code

### Step 6: Check Browser Console & Terminal

- **Browser Console**: Should show no errors
- **Terminal**: Check for any error messages or warnings

### Step 7: Test Frontend Integration (Optional)

If you want to test the API client:

1. Create a test page or use the existing `page.tsx`
2. Import and call `fetchHolidays()` from `src/app/lib/api.ts`
3. Display the HTML response

## Troubleshooting

### Issue: "CALENDARIFIC_API_KEY environment variable is not set"
**Solution**: 
- Check that `.env.local` exists in the root directory
- Verify the key is set: `CALENDARIFIC_API_KEY=your_key_here`
- **Restart the dev server** after changing `.env.local`

### Issue: API returns error
**Solution**:
- Check your Calendarific API key is valid
- Verify you haven't exceeded API rate limits
- Check terminal for detailed error messages

### Issue: Port 3000 already in use
**Solution**:
```bash
# Kill the process using port 3000, or use a different port:
npm run dev -- -p 3001
```

### Issue: TypeScript/Compilation Errors
**Solution**:
```bash
# Check for linting errors:
npm run lint

# Clear Next.js cache:
rm -rf .next
npm run dev
```

## Success Criteria ✅

You'll know everything works when:
- ✅ Dev server starts without errors
- ✅ All API endpoints return HTML tables
- ✅ No errors in browser console
- ✅ No errors in terminal
- ✅ API responses match expected format

## Next Steps After Local Testing

Once local testing is successful:
1. Fix any issues found
2. Test all edge cases
3. Prepare for Vercel deployment
4. Set up environment variables in Vercel dashboard

## Quick Test Commands

```bash
# Start dev server
npm run dev

# In another terminal, test API (PowerShell):
Invoke-WebRequest -Uri "http://localhost:3000/api/hldys?cntry=CA&yyyy=2024" | Select-Object -ExpandProperty Content

# Or use curl (if available):
curl "http://localhost:3000/api/hldys?cntry=CA&yyyy=2024"
```

