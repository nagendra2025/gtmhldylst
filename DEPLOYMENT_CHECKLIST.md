# Deployment Checklist

Use this checklist before pushing to GitHub and deploying to Vercel.

## Pre-Deployment Checklist

### Code Quality
- [x] All TypeScript types are defined (no `any` types)
- [x] ESLint passes without errors
- [x] Build succeeds (`npm run build`)
- [x] No console errors in development
- [x] Error handling implemented throughout

### Security
- [x] No hardcoded API keys or secrets
- [x] `.env.local` is in `.gitignore`
- [x] Environment variables documented
- [x] API keys are server-side only (not in client code)

### Documentation
- [x] README.md is up to date
- [x] PROJECT_DOCUMENTATION.md created
- [x] ARCHITECTURE.md created
- [x] All code comments are clear and helpful

### Functionality
- [x] Holiday search works correctly
- [x] Today's holidays feature works
- [x] Country dropdowns load properly
- [x] Error messages display correctly
- [x] Loading states work
- [x] Help modal functions correctly

### Testing
- [x] Tested with valid API key
- [x] Tested error handling (rate limits, network errors)
- [x] Tested with multiple countries
- [x] Tested form validation
- [x] Tested on different browsers (if possible)

## GitHub Push Checklist

### Before Pushing
- [ ] Review all changes (`git status`)
- [ ] Ensure `.env.local` is not committed
- [ ] Ensure `node_modules/` is not committed
- [ ] Ensure `.next/` is not committed
- [ ] Review `.gitignore` is correct

### Git Commands
```bash
# Check what will be committed
git status

# Add all files (except those in .gitignore)
git add .

# Commit with descriptive message
git commit -m "Initial commit: GetMeHolidaysList - Complete Next.js application"

# Push to remote
git push origin main
```

## Vercel Deployment Checklist

### Environment Variables
- [ ] `CALENDARIFIC_API_KEY` is set in Vercel dashboard
  - Go to: Project Settings → Environment Variables
  - Add: `CALENDARIFIC_API_KEY` with your actual key
  - Apply to: Production, Preview, Development

### Deployment Steps
1. [ ] Push code to GitHub
2. [ ] Import project in Vercel
3. [ ] Verify build settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
4. [ ] Add environment variable: `CALENDARIFIC_API_KEY`
5. [ ] Deploy
6. [ ] Test deployed application

### Post-Deployment Testing
- [ ] Verify homepage loads
- [ ] Test holiday search
- [ ] Test today's holidays
- [ ] Verify country dropdowns work
- [ ] Test error handling
- [ ] Check mobile responsiveness
- [ ] Verify API calls work (check Network tab)

## Troubleshooting

### Build Fails
- Check Node.js version (should be 18+)
- Run `npm install` locally first
- Check for TypeScript errors
- Review build logs in Vercel

### API Errors in Production
- Verify `CALENDARIFIC_API_KEY` is set correctly
- Check API key is valid and not expired
- Verify rate limits haven't been exceeded
- Check Vercel function logs

### Environment Variables Not Working
- Ensure variable name matches exactly (case-sensitive)
- Redeploy after adding environment variables
- Check that variables are applied to correct environments

## Quick Reference

### Local Development
```bash
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server
```

### Environment Variables
```env
# Required
CALENDARIFIC_API_KEY=your_key_here

# Optional (for future use)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

### Important Files
- `.env.local` - Local environment variables (not committed)
- `package.json` - Dependencies and scripts
- `next.config.mjs` - Next.js configuration
- `tsconfig.json` - TypeScript configuration
- `.gitignore` - Files to exclude from Git

---

**Last Updated**: 2024

