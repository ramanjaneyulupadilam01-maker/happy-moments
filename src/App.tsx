import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { EventProvider } from './context/EventContext';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import EventTypeSelection from './pages/EventTypeSelection';
import EventDetailsForm from './pages/EventDetailsForm';
import TemplateSelection from './pages/TemplateSelection';
import GuestManagement from './pages/GuestManagement';
import SendInvitations from './pages/SendInvitations';
import RSVPDashboard from './pages/RSVPDashboard';
import ReminderSettings from './pages/ReminderSettings';
import ReturnGifts from './pages/ReturnGifts';
import BabyRegistry from './pages/BabyRegistry';
import GuestView from './pages/GuestView';
import AllInvitations from './pages/AllInvitations';
import Shopping from './pages/Shopping';
import PaymentGateway from './pages/PaymentGateway';

function App() {
  return (
    <EventProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout><LandingPage /></Layout>} />
          <Route path="/invitations" element={<Layout><AllInvitations /></Layout>} />
          <Route path="/event-type" element={<Layout><EventTypeSelection /></Layout>} />
          <Route path="/event-details" element={<Layout><EventDetailsForm /></Layout>} />
          <Route path="/templates" element={<Layout><TemplateSelection /></Layout>} />
          <Route path="/guests" element={<Layout><GuestManagement /></Layout>} />
          <Route path="/send" element={<Layout><SendInvitations /></Layout>} />
          <Route path="/dashboard" element={<Layout><RSVPDashboard /></Layout>} />
          <Route path="/reminders" element={<Layout><ReminderSettings /></Layout>} />
          <Route path="/gifts" element={<Layout><ReturnGifts /></Layout>} />
          <Route path="/shopping" element={<Layout><Shopping /></Layout>} />
          <Route path="/payment" element={<Layout><PaymentGateway /></Layout>} />
          <Route path="/registry" element={<Layout><BabyRegistry /></Layout>} />
          <Route path="/invite/:eventId" element={<GuestView />} />
        </Routes>
      </Router>
    </EventProvider>
  );
}

export default App;

