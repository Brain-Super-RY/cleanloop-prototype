import { PrototypeProvider, usePrototype } from './context/PrototypeContext'
import { LayoutShell } from './components/LayoutShell'
import { ConfirmModal } from './components/ConfirmModal'
import { ToastBanner } from './components/ToastBanner'
import { DemoControlBar } from './components/DemoControlBar'
import { OnboardingPage } from './pages/OnboardingPage'
import { LoginPage } from './pages/LoginPage'
import { AddressSetupPage } from './pages/AddressSetupPage'
import { HomePage } from './pages/HomePage'
import { DetailLaundryPage } from './pages/DetailLaundryPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { VoucherPage } from './pages/VoucherPage'
import { PaymentPage } from './pages/PaymentPage'
import { TrackerPage } from './pages/TrackerPage'
import { RescheduleAddressPage } from './pages/RescheduleAddressPage'
import { ChatCourierPage } from './pages/ChatCourierPage'
import { ReviewPage } from './pages/ReviewPage'
import { NotificationsPage } from './pages/NotificationsPage'
import { ReminderPage } from './pages/ReminderPage'
import { HistoryPage } from './pages/HistoryPage'
import { ProfilePage } from './pages/ProfilePage'

function ActiveScreen() {
  const { state } = usePrototype()

  switch (state.screen) {
    case 'S01':
      return <OnboardingPage />
    case 'S02':
      return <LoginPage />
    case 'S03':
      return <AddressSetupPage />
    case 'S05':
      return <DetailLaundryPage />
    case 'S06':
      return <CheckoutPage />
    case 'S07':
      return <VoucherPage />
    case 'S08':
      return <PaymentPage />
    case 'S09':
      return <TrackerPage />
    case 'S10':
      return <RescheduleAddressPage />
    case 'S11':
      return <ChatCourierPage />
    case 'S12':
      return <ReviewPage />
    case 'S13':
      return <NotificationsPage />
    case 'S14':
      return <ReminderPage />
    case 'S15':
      return <HistoryPage />
    case 'S16':
      return <ProfilePage />
    case 'S04':
    default:
      return <HomePage />
  }
}

export default function App() {
  return (
    <PrototypeProvider>
      <LayoutShell>
        <ActiveScreen />
      </LayoutShell>
      <ToastBanner />
      <ConfirmModal />
      <DemoControlBar />
    </PrototypeProvider>
  )
}
