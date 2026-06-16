# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here
2. If yes — match its exact classes
3. If no — build it following ui-rules.md and ui-tokens.md, then add it here

After building any component — update this file with the component name, file path, and exact classes used.

---

## Components

### Layout Components

#### [Navbar.tsx](file:///c:/Users/alamu/Desktop/jobpilot/components/layout/Navbar.tsx)
- **Container**: `sticky top-0 z-50 h-16 w-full border-b border-border bg-surface px-6 md:px-8`
- **Inner Wrapper**: `mx-auto flex h-full w-full max-w-[1440px] items-center relative`
- **Alignment Structure**: Uses split flex layout with `flex flex-1 justify-start` (logo block) and `flex flex-1 justify-end` (CTA button block), while standard `<nav>` is placed at perfect visual center using `absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`.
- **Logo image**: Statically imported `<Image src={logoImg} className="h-5 w-auto object-contain" />` (scaled down to h-5/20px to prevent visual bloating and aspect-ratio warnings)
- **Nav items**: `text-sm font-medium transition-colors hover:text-accent` (active: `text-accent`, inactive: `text-text-secondary`)
- **Action button**: `inline-flex h-10 items-center justify-center rounded-md bg-text-darkest px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-opacity-90`

#### [Footer.tsx](file:///c:/Users/alamu/Desktop/jobpilot/components/layout/Footer.tsx)
- **Container**: `w-full border-t border-border bg-surface px-6 py-8 md:px-8`
- **Inner Wrapper**: `mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 sm:flex-row`
- **Logo image**: Statically imported `<Image src={logoImg} className="h-5 w-auto object-contain" />` (scaled down to h-5/20px to match navbar)
- **Policy Links**: `flex items-center gap-6 text-xs font-medium text-text-secondary md:gap-8`

### Homepage Components

#### [Hero.tsx](file:///c:/Users/alamu/Desktop/jobpilot/components/homepage/Hero.tsx)
- **Layout Structure**: Split into a top content block, a middle divider line (`border-t border-border`), and a bottom browser demo block.
- **Top Content Block**: `relative isolate overflow-hidden px-6 py-20 text-center md:px-8 md:py-32 bg-surface`
- **Mesh Gradients**: Three absolute positioned glowing blobs behind top block:
  - `bg-accent/15 blur-[100px] h-[450px] w-[700px]`
  - `bg-info/12 blur-[90px] h-[300px] w-[500px]`
  - `bg-accent-light/40 blur-[110px] h-[350px] w-[550px]`
- **Bottom Demo Block**: `bg-surface-secondary px-6 py-16 md:px-8 md:py-20 text-center border-b border-border`
- **Browser Demo Container**: `overflow-hidden rounded-2xl border border-border bg-surface shadow-xl`
- **Browser Address Bar**: `mx-auto flex h-7 w-full max-w-md items-center justify-center rounded-md border border-border bg-surface px-3 text-xs text-text-muted`
- **Dashboard Preview Image**: `<Image src="/public/images/dashboard-demo.png" width={2004} height={1250} className="w-full h-auto object-contain" />` (guarantees perfect scale/fit)

#### [Features.tsx](file:///c:/Users/alamu/Desktop/jobpilot/components/homepage/Features.tsx)
- **Grid Container**: `bg-surface px-6 py-20 md:px-8 md:py-24` inside `max-w-[1440px] mx-auto`
- **Section Grid**: `grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16`
- **Feature Title**: `text-3xl font-bold tracking-tight text-text-darkest sm:text-4xl`
- **Interactive Tabs (ManageFeatures & ConfidenceFeatures)**: `flex flex-col items-start border-l-4 py-3 pl-5 text-left transition-all duration-200 cursor-pointer`
  - Active: `border-accent bg-accent-muted/40 text-text-darkest`
  - Inactive: `border-border hover:border-text-muted hover:bg-surface-secondary/50 text-text-secondary`
- **Image Frames**:
  - Jobs List: `relative w-full overflow-hidden rounded-2xl border border-border bg-surface-secondary p-2 shadow-lg`
  - Agent Log: `relative w-full overflow-hidden rounded-2xl border border-border bg-[#131316] p-2 shadow-lg`

#### [Testimonial.tsx](file:///c:/Users/alamu/Desktop/jobpilot/components/homepage/Testimonial.tsx)
- **Container**: `bg-surface px-6 py-20 text-center md:px-8 md:py-24 border-t border-border`
- **Stories Subtitle**: `text-xs font-bold uppercase tracking-wider text-accent`
- **Quote Text**: `text-xl font-medium leading-relaxed text-text-darkest sm:text-2xl md:text-3xl`
- **Avatar Frame**: `overflow-hidden rounded-full border border-border`
- **Author Details**: `text-sm font-bold text-text-darkest` and `text-xs text-text-secondary font-medium`

### Authentication Components

#### [login/page.tsx](file:///c:/Users/alamu/Desktop/jobpilot/app/(auth)/login/page.tsx)
- **Layout Structure**: Split screen on desktop (`lg:flex-row`), containing a left branding/features pane and a right login card/form pane.
- **Left CTA Pane**: `relative hidden w-full lg:flex lg:w-1/2 flex-col justify-between p-12 bg-overlay-dark text-white`
  - Mesh Gradients: Purple and blue blobs (`bg-accent/20 blur-[130px]`, `bg-info/20 blur-[100px]`)
  - Features block: Vertical stack of checkmark cards (`flex items-start gap-4`) using `bg-success/10 p-2 text-success`
- **Right Form Pane**: `flex flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-background`
  - Login Card: `rounded-2xl border border-border bg-surface p-8 shadow-xl`
  - Logo image: Statically imported logo image `@/public/public/logo.png` scaled as `h-10 w-auto object-contain`
  - OAuth Buttons:
    - Google: `border border-border bg-surface hover:bg-surface-secondary` with Google SVG icon
    - GitHub: `bg-text-darkest hover:bg-opacity-90 text-white` with GitHub SVG icon


### Dashboard Components

#### [dashboard/page.tsx](file:///c:/Users/alamu/Desktop/jobpilot/app/dashboard/page.tsx)
- **Container**: `flex min-h-screen flex-col bg-background`
- **Main Wrapper**: `flex flex-1 items-center justify-center p-6`
- **Placeholder Card**: `w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-xl`
- **Header Text**: `text-base font-semibold text-text-primary mb-2`
- **Description Text**: `text-sm font-medium text-text-secondary mb-6 leading-relaxed`
- **Action button**: `text-sm font-semibold text-text-dark hover:text-accent transition-colors disabled:opacity-50 cursor-pointer focus:outline-none`

#### [profile/page.tsx](file:///c:/Users/alamu/Desktop/jobpilot/app/profile/page.tsx)
- Same structure, container, and classes as `dashboard/page.tsx`.

#### [find-jobs/page.tsx](file:///c:/Users/alamu/Desktop/jobpilot/app/find-jobs/page.tsx)
- Same structure, container, and classes as `dashboard/page.tsx`.


### Global / Structural Styles

#### Centered Page Framing Container (`page.tsx`)
- Container: `mx-auto my-6 flex w-full max-w-[1440px] flex-col border border-border bg-surface shadow-sm rounded-2xl overflow-hidden flex-grow`

#### Diagonal Stripes Divider Spacers (`globals.css` & `page.tsx`)
- CSS Utility:
  ```css
  .bg-stripes {
    background-image: repeating-linear-gradient(
      45deg,
      var(--color-border) 0px,
      var(--color-border) 1px,
      transparent 1px,
      transparent 10px
    );
  }
  ```
- Component usage: `<div className="h-12 bg-stripes border-t border-b border-border" />` (used to separate all landing page sections)
