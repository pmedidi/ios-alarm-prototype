# iOS Alarm Prototype - HCI Study

A production-ready Next.js 14 web application simulating redesigned iOS Clock alarm flows for Human-Computer Interaction research. This prototype demonstrates four distinct alarm interaction patterns with client-side persistence and time-accelerated simulation.

## Features

### 🔔 Four Alarm Variants

1. **Baseline** - Traditional iOS-style daily recurring alarms
   - Always repeats daily
   - Stays enabled after ringing
   - Mimics current iOS Clock behavior

2. **Calendar Picker** - Date-specific one-time alarms
   - Select a specific future date
   - Rings once and then can be reset
   - Useful for appointments and one-off events

3. **Smart Toggle** - Alarms with auto-disable capability
   - Choose between daily or one-time
   - Optional auto-disable after ringing
   - Visual confirmation when auto-disabled

4. **Hybrid** - Combines calendar and auto-disable features
   - Date-specific with auto-disable option
   - Maximum flexibility for various use cases

### ⚡ Key Capabilities

- **Client-side only** - No backend required, all state in localStorage
- **Time acceleration** - Speed up simulation 1x/10x/60x for rapid testing
- **Real-time scheduler** - Client-side alarm monitoring with visual/audio feedback
- **Responsive design** - Mobile-first, centered 420px "phone frame" layout
- **Dark mode** - Automatic theme detection with smooth transitions
- **Accessibility** - Full keyboard navigation, ARIA labels, screen reader support
- **Demo data** - Pre-populated seed alarms for quick testing

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (strict type safety)
- **Tailwind CSS** (utility-first styling)
- **lucide-react** (icon library)
- **clsx** (conditional class names)

## Local Development

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
# Create optimized production build
npm run build

# Test production build locally
npm start
```

### Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create optimized production build
- `npm start` - Serve production build locally
- `npm run lint` - Run ESLint for code quality

## How It Works

### Time Simulation & Scheduler

The app uses a client-side scheduler (`/lib/clock.ts`) that:

1. Checks every second if any enabled alarms match the current time
2. Applies a time multiplier (1x, 10x, 60x) to speed up demos
3. Triggers alarms when `HH:MM` matches, respecting date constraints for one-time alarms
4. Prevents re-triggering within the same minute

### Time Multiplier

The time multiplier accelerates the demo without changing `Date.now()`:

- **1x** - Real-time checking (production speed)
- **10x** - 10× faster for moderate acceleration
- **60x** - 60× faster for rapid testing (1 minute = 1 second)

*Note: The multiplier affects how quickly the scheduler detects matches, not the actual system clock.*

### Storage

All alarms are persisted to `localStorage` under the key `alarms_v1`:

```typescript
{
  id: string;
  label: string;
  time: string;        // "HH:MM" 24h format
  dateISO?: string;    // "YYYY-MM-DD" for calendar/hybrid
  repeat: 'once' | 'daily';
  autoDisable?: boolean;
  enabled: boolean;
  hasRung?: boolean;
  variant: 'baseline' | 'calendar' | 'smart' | 'hybrid';
}
```

## Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"New Project"**
4. Import your GitHub repository
5. Vercel auto-detects Next.js:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
6. Click **"Deploy"**
7. Your app will be live at `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Environment Variables

No environment variables required - the app is fully client-side.

## How to Demo

### For Study Participants

1. **Open the deployed link** in a browser (mobile or desktop)
2. Click **"Seed Demo Data"** to load example alarms
3. Set **Time Speed to 60x** for rapid testing
4. Navigate between tabs to explore different alarm variants
5. Try the testing tasks (click the **"?"** icon for guidance):
   - Create a daily alarm in Baseline
   - Create a date-specific alarm in Calendar/Hybrid
   - Enable an alarm with auto-disable and observe behavior

### For Researchers

- **Seed Data** provides 4 pre-configured alarms (one per variant)
- **Time Speed 60x** allows observing alarms ring within ~10 seconds
- **Reset All** clears localStorage for a fresh session
- All interactions are logged client-side (extend with analytics if needed)

## Project Structure

```
ios-alarm-prototype/
├── app/
│   ├── baseline/page.tsx       # Baseline variant page
│   ├── calendar/page.tsx       # Calendar variant page
│   ├── smart/page.tsx          # Smart toggle variant page
│   ├── hybrid/page.tsx         # Hybrid variant page
│   ├── AppProvider.tsx         # Global state & scheduler
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Root redirect
│   └── globals.css             # Global styles
├── components/
│   ├── AlarmList.tsx           # Alarm list UI
│   ├── AlarmForm.tsx           # Add/edit alarm modal
│   ├── AlarmRingModal.tsx      # Ring notification
│   ├── Banner.tsx              # Toast notifications
│   ├── Tabs.tsx                # Tab navigation
│   ├── TimeMultiplier.tsx      # Speed control
│   └── HelpSheet.tsx           # Help panel
├── lib/
│   ├── types.ts                # TypeScript definitions
│   ├── alarmsStore.ts          # localStorage hook
│   ├── clock.ts                # Scheduler logic
│   ├── date.ts                 # Date/time utilities
│   └── seedData.ts             # Demo data generator
├── public/
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Customization

### Changing Variant Labels

Edit `components/AlarmList.tsx`:

```typescript
function getVariantTitle(variant: AlarmVariant): string {
  // Customize titles here
}

function getVariantDescription(variant: AlarmVariant): string {
  // Customize descriptions here
}
```

### Adjusting Time Multipliers

Edit `components/TimeMultiplier.tsx`:

```typescript
const multipliers: TimeMultiplier[] = [1, 10, 60]; // Add more values
```

### Modifying Seed Data

Edit `lib/seedData.ts` to change demo alarms.

### Styling

All styles use Tailwind CSS classes. Key design tokens:

- Max width: `max-w-[420px]` (phone frame)
- Color palette: `gray`, `blue`, `green`, `red` scales
- Border radius: `rounded-lg`, `rounded-xl`, `rounded-2xl`
- Dark mode: All components support `dark:` variants

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

Requires `localStorage` and ES2020+ JavaScript features.

## Testing Checklist

- [ ] Add/edit/delete alarms in each variant
- [ ] Toggle alarms on/off with the switch
- [ ] Verify localStorage persistence (refresh page)
- [ ] Test time acceleration (1x, 10x, 60x)
- [ ] Confirm alarm rings at correct time
- [ ] Verify auto-disable works (Smart/Hybrid)
- [ ] Check dark mode toggle
- [ ] Test keyboard navigation
- [ ] Verify responsive layout on mobile

## Troubleshooting

**Alarms not ringing?**
- Ensure alarm is enabled (green toggle)
- Check time is set correctly (24h format)
- For calendar alarms, verify date matches today
- Increase time multiplier to 60x for faster testing

**Data not persisting?**
- Check browser allows localStorage
- Try incognito mode if extensions block storage
- Clear site data and reload if corrupted

**Build errors?**
- Delete `.next` folder and `node_modules`
- Run `npm install` again
- Ensure Node.js 18+ is installed

## License

MIT License - Free for research and educational use.

## Credits

Built for HCI research exploring alarm interaction patterns. Designed to be extended with analytics, A/B testing, or additional variants.

---

**Questions?** Open an issue on GitHub or contact the research team.
