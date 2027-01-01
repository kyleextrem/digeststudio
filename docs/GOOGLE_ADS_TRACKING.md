# Google Ads Conversion Tracking

This site tracks three conversion types for Google Ads:

## Environment Variables

Set these in Vercel or your `.env.local`:

```bash
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-18599973276
NEXT_PUBLIC_GOOGLE_ADS_GROWTH_AUDIT_LABEL=qOlsCN6i98AdEJyjlKVF
NEXT_PUBLIC_GOOGLE_ADS_VISIBILITY_AUDIT_LABEL=41eUCOGi98AdEJyjlKVF
NEXT_PUBLIC_GOOGLE_ADS_CALL_BOOKED_LABEL=jNhlCOSi98AdEJyjlKVF
```

If any variable is unset, that conversion will not fire (no-op). The site will work normally.

## Conversions

| Event | Trigger | Label Variable | GA4 Event |
|-------|---------|---------------|-----------|
| **Growth Audit Lead** | Successful submission of `/growth-audit` form (name/email/phone) | `NEXT_PUBLIC_GOOGLE_ADS_GROWTH_AUDIT_LABEL` | `generate_lead` with `form: growth_audit` |
| **Visibility Audit Lead** | Email/name captured at `/visibility-audit` (step 3) | `NEXT_PUBLIC_GOOGLE_ADS_VISIBILITY_AUDIT_LABEL` | `generate_lead` with `form: visibility_audit, score: <total>` |
| **Call Booking Click** | Click on any Cal.com link (cal.com/digest/digest-studio) | `NEXT_PUBLIC_GOOGLE_ADS_CALL_BOOKED_LABEL` | `call_booking_click` with `url: <cal-link>` |

**Note on Cal.com tracking:** The site uses standard links to Cal.com, not an embed. Conversions fire on click as a **proxy** for bookings. For true booking confirmation, consider embedding Cal.com and listening for `bookingSuccessful` events.

## Implementation

- **gtag setup:** `app/layout.tsx` loads the Google Ads ID onto the existing gtag instance (reuses GA4's gtag, no double-load)
- **Conversion helper:** `lib/google-ads.ts` reads env vars and fires `gtag('event', 'conversion', ...)`
- **Form tracking:** Growth Audit, Visibility Audit, and the homepage contact form fire conversions only after a confirmed successful submission, and only with advertising consent
- **Cal link tracking:** `components/CalLink.tsx` wraps all Cal.com links and fires on click, subject to consent
- **Consent:** GA4 loads after analytics consent. Meta Pixel and Google Ads load after advertising consent. Tracking IDs are unchanged.

## Testing with Google Tag Assistant

1. Install [Tag Assistant Companion](https://tagassistant.google.com/) Chrome extension
2. Set env vars locally or in preview deployment
3. Open Tag Assistant and start recording
4. Submit a form or click a Cal.com link
5. Check Tag Assistant for:
   - `config` event with `AW-18599973276`
   - `conversion` events with `send_to` values like:
     - `AW-18599973276/qOlsCN6i98AdEJyjlKVF` (Growth Audit)
     - `AW-18599973276/41eUCOGi98AdEJyjlKVF` (Visibility Audit)
     - `AW-18599973276/jNhlCOSi98AdEJyjlKVF` (Call Booked)

**Common issues:**
- Conversion not firing → check env var is set and matches Google Ads
- Conversion fires but not in Google Ads → verify label exactly matches the conversion action in Google Ads
- Double gtag load → check that only one `gtag.js` script is in `layout.tsx`

## Contact 404

The route `/contact` redirects to the homepage contact section at `/#contact`.
