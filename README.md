# Happy Moments - Digital Invitations & Event Planning Website

A modern, production-ready web application for creating, customizing, sending, and managing digital invitations for life's special moments.

## 🎯 Features

- **Event Creation**: Choose from multiple event types (Gender Reveal, Baby Shower, 1st Birthday, Cradle Ceremony, Housewarming, or Custom)
- **Template Selection**: Browse and select from a curated collection of invitation templates
- **Guest Management**: Add guests manually or import from contacts, with full CRUD operations
- **RSVP Tracking**: Real-time dashboard to monitor guest responses (Will Attend, Tentative, Declined, No Response)
- **Automated Reminders**: Configure smart reminders for different guest groups
- **Return Gifts**: Integrated shopping experience for event return gifts
- **Baby Registry**: Special registry feature for baby-related events
- **Guest View**: Beautiful, shareable invitation links for guests (no login required)
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Lucide React** - Modern icon library

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Invite_Project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── Layout.tsx
│   ├── ProgressBar.tsx
│   └── Textarea.tsx
├── context/             # React Context for state management
│   └── EventContext.tsx
├── pages/               # Page components
│   ├── LandingPage.tsx
│   ├── EventTypeSelection.tsx
│   ├── EventDetailsForm.tsx
│   ├── TemplateSelection.tsx
│   ├── GuestManagement.tsx
│   ├── SendInvitations.tsx
│   ├── RSVPDashboard.tsx
│   ├── ReminderSettings.tsx
│   ├── ReturnGifts.tsx
│   ├── BabyRegistry.tsx
│   └── GuestView.tsx
├── types/               # TypeScript type definitions
│   └── index.ts
├── App.tsx              # Main app component with routing
├── main.tsx             # Application entry point
└── index.css            # Global styles
```

## 🎨 Design Philosophy

- **Clean & Modern**: Minimal UI with generous spacing
- **Warm & Friendly**: Family-oriented visual language
- **Premium but Approachable**: Professional without being flashy
- **Smooth Animations**: Subtle, purposeful motion that enhances UX
- **Responsive First**: Mobile-first design approach

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Pages & Routes

- `/` - Landing page
- `/event-type` - Event type selection
- `/event-details` - Event details form
- `/templates` - Template selection
- `/guests` - Guest management
- `/send` - Send invitations
- `/dashboard` - RSVP dashboard
- `/reminders` - Reminder settings
- `/gifts` - Return gifts shopping
- `/registry` - Baby registry
- `/invite/:eventId` - Guest view (shareable link)

## 🎭 Key Features Explained

### Event Flow
1. User selects event type
2. Fills in event details
3. Chooses a template
4. Adds guests
5. Sends invitations
6. Tracks RSVPs on dashboard

### Guest Experience
- Receives invitation via SMS or shareable link
- Views beautiful invitation design
- Responds to RSVP
- Views registry/gift options (if applicable)

### Organizer Features
- Real-time RSVP tracking
- Automated reminder configuration
- Guest list management
- Return gifts shopping
- Baby registry creation (for applicable events)

## 🔧 Configuration

### Tailwind CSS
Custom configuration in `tailwind.config.js` includes:
- Custom color palette (primary, accent colors)
- Custom animations (fade-in-up, scale-in, etc.)
- Extended theme settings

### TypeScript
Strict mode enabled for type safety. Configuration in `tsconfig.json`.

## 📝 Notes

- Currently uses mock data for templates, gifts, and registry items
- Contact import feature requires Web Contacts API implementation
- SMS sending requires backend integration
- File upload for custom templates requires backend storage
- All data is stored in React Context (consider adding backend persistence)

## 🎯 Future Enhancements

- Backend API integration
- User authentication
- Database persistence
- Real SMS/Email sending
- Payment integration for gifts
- Advanced template customization
- Analytics and reporting
- Multi-language support

## 📄 License

This project is part of the Happy Moments platform.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS

