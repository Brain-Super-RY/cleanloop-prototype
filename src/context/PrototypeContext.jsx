import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  INITIAL_ADDRESSES,
  INITIAL_CHAT_MESSAGES,
  INITIAL_NOTIFICATIONS,
  MOCK_LAUNDRIES,
  MOCK_VOUCHERS,
  ORDER_STAGES,
} from '../data/mockLaundries'

const STORAGE_KEY = 'cleanloop_state_v2'
const THEME_STORAGE_KEY = 'cleanloop-theme-v1'

function loadInitialTheme() {
  try {
    const q = new URLSearchParams(window.location.search).get('theme')
    if (q === 'dark' || q === 'light') return q
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Ignore storage read errors
  }
  return 'light'
}

const DEFAULT_STATE = {
  screen: 'S01',
  isLoggedIn: false,
  userProfile: {
    name: 'Rizky Pratama',
    email: 'rizky.mahasiswa@unsika.ac.id',
    campus: 'S1 Informatika UNSIKA',
    phone: '081234567890',
    favoritePayment: 'QRIS',
  },
  addresses: INITIAL_ADDRESSES,
  primaryAddressId: 'addr-1',
  activeLaundryId: 'washpoint',
  checkoutDraft: {
    laundryId: 'washpoint',
    serviceKey: 'ekspres',
    quantity: 3,
    pickupSlot: 'Hari ini, 17.00 - 19.00',
    notes: 'Pisah baju putih',
    paymentMethod: 'QRIS',
    voucherCode: '',
  },
  pendingPaymentOrder: null,
  selectedOrderId: 'CL-2041',
  reviewTargetOrderId: 'CL-1988',
  reminder: {
    enabled: true,
    day: 'Kamis',
    time: '19:00',
    laundryId: 'washpoint',
    serviceKey: 'reguler',
    weightKg: 3,
  },
  notifications: INITIAL_NOTIFICATIONS,
  chatThreads: INITIAL_CHAT_MESSAGES,
  orders: [
    {
      id: 'CL-2041',
      laundryId: 'washpoint',
      laundryName: 'WashPoint Telukjambe',
      serviceKey: 'ekspres',
      serviceName: 'Kiloan Ekspres (12 Jam)',
      unit: 'kg',
      quantity: 3,
      unitPrice: 10000,
      pickupFee: 0,
      discount: 0,
      voucherCode: '',
      totalPrice: 30000,
      pickupSlot: 'Hari ini, 17.00 - 19.00',
      address: 'Kos Putra Melati, Jl. HS. Ronggowaluyo No. 14, Lantai 2, Kamar 08',
      notes: 'Pisah baju putih',
      paymentMethod: 'QRIS',
      stageIndex: 2,
      status: 'active',
      createdAt: 'Hari ini, 14.15 WIB',
      etaText: 'Besok, 08.00 WIB',
      courierName: 'Mas Riko (Kurir Kos)',
      reviewed: false,
    },
    {
      id: 'CL-1988',
      laundryId: 'washpoint',
      laundryName: 'WashPoint Telukjambe',
      serviceKey: 'reguler',
      serviceName: 'Kiloan Reguler (48 Jam)',
      unit: 'kg',
      quantity: 4,
      unitPrice: 6000,
      pickupFee: 0,
      discount: 0,
      voucherCode: '',
      totalPrice: 24000,
      pickupSlot: 'Kamis lalu, 19.00 - 21.00',
      address: 'Kos Putra Melati, Jl. HS. Ronggowaluyo No. 14, Lantai 2, Kamar 08',
      notes: 'Lipat rapi siap lemari',
      paymentMethod: 'QRIS',
      stageIndex: 4,
      status: 'completed',
      createdAt: '26 Nov 2026, 19.05 WIB',
      etaText: 'Selesai 28 Nov 2026',
      courierName: 'Mas Riko (Kurir Kos)',
      reviewed: false,
    },
    {
      id: 'CL-1932',
      laundryId: 'kinclong',
      laundryName: 'Kinclong Express Kos',
      serviceKey: 'ekspres',
      serviceName: 'Kiloan Super Kilat (6 Jam)',
      unit: 'kg',
      quantity: 2,
      unitPrice: 12000,
      pickupFee: 0,
      discount: 0,
      voucherCode: '',
      totalPrice: 24000,
      pickupSlot: '19 Nov 2026, 08.00 - 10.00',
      address: 'Kos Putra Melati, Jl. HS. Ronggowaluyo No. 14, Lantai 2, Kamar 08',
      notes: 'Ada noda membandel',
      paymentMethod: 'COD Tunai',
      stageIndex: 4,
      status: 'completed',
      createdAt: '19 Nov 2026, 08.10 WIB',
      etaText: 'Selesai 19 Nov 2026',
      courierName: 'Mas Dani',
      reviewed: true,
      rating: 5,
      reviewTags: ['Wangi tahan lama', 'Tepat waktu'],
      reviewText: 'Tepat waktu dan sangat membantu pas minggu presentasi.',
    },
  ],
}

const VALID_SCREENS = new Set([
  'S01', 'S02', 'S03', 'S04', 'S05', 'S06', 'S07', 'S08',
  'S09', 'S10', 'S11', 'S12', 'S13', 'S14', 'S15', 'S16',
])

function loadInitialState() {
  const params = new URLSearchParams(window.location.search)
  const urlScreen = params.get('screen')?.toUpperCase()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        ...DEFAULT_STATE,
        ...parsed,
        screen: urlScreen && VALID_SCREENS.has(urlScreen) ? urlScreen : (parsed.screen || 'S01'),
      }
    }
  } catch {
    // Fallback cleanly
  }
  return {
    ...DEFAULT_STATE,
    screen: urlScreen && VALID_SCREENS.has(urlScreen) ? urlScreen : DEFAULT_STATE.screen,
  }
}

const PrototypeContext = createContext(null)

export function PrototypeProvider({ children }) {
  const [state, setState] = useState(loadInitialState)
  const [theme, setTheme] = useState(loadInitialTheme)
  const [historyStack, setHistoryStack] = useState([])
  const [toast, setToast] = useState(null)
  const [confirmModal, setConfirmModal] = useState(null)
  const [simulatedReminderBanner, setSimulatedReminderBanner] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore quota
    }
  }, [theme])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [state.screen])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore quota
    }
  }, [state])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3600)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = (message, tone = 'success') => {
    setToast({ id: Date.now(), message, tone })
  }

  const navigate = (nextScreen, opts = {}) => {
    if (!VALID_SCREENS.has(nextScreen)) return
    setState((prev) => {
      if (!opts.replace && prev.screen !== nextScreen) {
        setHistoryStack((h) => [...h.slice(-15), prev.screen])
      }
      return {
        ...prev,
        screen: nextScreen,
        ...(opts.patch || {}),
      }
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBack = (fallbackScreen = 'S04') => {
    if (historyStack.length > 0) {
      const prevScr = historyStack[historyStack.length - 1]
      setHistoryStack((h) => h.slice(0, -1))
      setState((prev) => ({ ...prev, screen: prevScr }))
    } else {
      setState((prev) => ({ ...prev, screen: fallbackScreen }))
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const primaryAddress = useMemo(
    () => state.addresses.find((a) => a.id === state.primaryAddressId) || state.addresses[0],
    [state.addresses, state.primaryAddressId]
  )

  const formatShortAddress = (addr) => {
    if (!addr) return 'Atur Alamat Kos'
    const base = addr.label.replace(' (Utama)', '')
    return addr.room ? `${base}, ${addr.room.split(',')[1]?.trim() || addr.room}` : base
  }

  const formatFullAddress = (addr) => {
    if (!addr) return ''
    return `${addr.label.replace(' (Utama)', '')}, ${addr.street}${addr.room ? `, ${addr.room}` : ''}`
  }

  const loginUser = (profilePatch = {}, skipAddressIfSet = true) => {
    setState((prev) => ({
      ...prev,
      isLoggedIn: true,
      userProfile: { ...prev.userProfile, ...profilePatch },
      screen: skipAddressIfSet && prev.addresses.length > 0 ? 'S04' : 'S03',
    }))
    showToast('Sesi mahasiswa aktif')
  }

  const saveInitialAddress = (addrInput) => {
    const newId = 'addr-1'
    const cleanAddr = {
      id: newId,
      label: addrInput.label.trim(),
      area: addrInput.area || 'UNSIKA Timur',
      street: addrInput.street.trim(),
      room: addrInput.room.trim(),
      landmark: addrInput.landmark.trim(),
    }
    setState((prev) => {
      const others = prev.addresses.filter((a) => a.id !== newId)
      return {
        ...prev,
        isLoggedIn: true,
        addresses: [cleanAddr, ...others],
        primaryAddressId: newId,
        screen: 'S04',
      }
    })
    showToast('Alamat kos utama disimpan. Mitra sekitar kampus siap dipesan.')
  }

  const addOrSelectAddress = (addrOrId) => {
    if (typeof addrOrId === 'string') {
      setState((prev) => ({ ...prev, primaryAddressId: addrOrId }))
      showToast('Alamat utama penjemputan diperbarui.')
      return
    }
    const newId = `addr-${Date.now()}`
    const created = { id: newId, ...addrOrId }
    setState((prev) => ({
      ...prev,
      addresses: [created, ...prev.addresses],
      primaryAddressId: newId,
    }))
    showToast('Alamat kos baru ditambahkan dan dijadikan utama.')
  }

  const openDetail = (laundryId) => {
    navigate('S05', { patch: { activeLaundryId: laundryId } })
  }

  const openCheckout = (laundryId, overrides = {}) => {
    const laundry = MOCK_LAUNDRIES.find((l) => l.id === laundryId) || MOCK_LAUNDRIES[0]
    navigate('S06', {
      patch: {
        activeLaundryId: laundry.id,
        checkoutDraft: {
          laundryId: laundry.id,
          serviceKey: overrides.serviceKey || laundry.services[0].key,
          quantity: overrides.quantity || Math.max(laundry.minOrderKg || 2, 2),
          pickupSlot:
            overrides.pickupSlot ||
            (laundry.isOpen ? 'Hari ini, 17.00 - 19.00' : 'Besok, 08.00 - 10.00'),
          notes: overrides.notes ?? '',
          paymentMethod: overrides.paymentMethod || state.userProfile.favoritePayment || 'QRIS',
          voucherCode: overrides.voucherCode ?? state.checkoutDraft.voucherCode ?? '',
        },
      },
    })
  }

  const updateCheckoutDraft = (patch) => {
    setState((prev) => ({
      ...prev,
      checkoutDraft: { ...prev.checkoutDraft, ...patch },
    }))
  }

  const applyVoucher = (code) => {
    const clean = (code || '').trim().toUpperCase()
    const found = MOCK_VOUCHERS.find((v) => v.code === clean)
    if (!found) return { ok: false, error: `Kode "${clean}" tidak ditemukan. Coba GRATISJEMPUT atau MAHASISWA15.` }
    setState((prev) => ({
      ...prev,
      checkoutDraft: { ...prev.checkoutDraft, voucherCode: found.code },
    }))
    showToast(`Kupon ${found.code} berhasil diterapkan ke Checkout.`)
    return { ok: true, voucher: found }
  }

  const removeVoucher = () => {
    updateCheckoutDraft({ voucherCode: '' })
    showToast('Kupon promo dilepas dari Checkout.', 'info')
  }

  const computeCheckoutSummary = () => {
    const draft = state.checkoutDraft
    const laundry = MOCK_LAUNDRIES.find((l) => l.id === draft.laundryId) || MOCK_LAUNDRIES[0]
    const service = laundry.services.find((s) => s.key === draft.serviceKey) || laundry.services[0]
    const subtotal = service.price * draft.quantity
    const pickupFee = laundry.pickupFee || 0
    const voucher = MOCK_VOUCHERS.find((v) => v.code === draft.voucherCode) || null
    let discount = 0
    let voucherWarning = ''
    if (voucher) {
      if (subtotal < voucher.minTotal) {
        voucherWarning = `Minimal belanja ${formatRupiah(voucher.minTotal)} (kurang ${formatRupiah(
          voucher.minTotal - subtotal
        )}) agar kupon ${voucher.code} aktif.`
      } else if (voucher.discountType === 'pickup_or_flat') {
        discount = Math.min(pickupFee > 0 ? pickupFee : voucher.amount, voucher.amount)
      } else if (voucher.discountType === 'percent') {
        discount = Math.min(Math.round((subtotal * voucher.percent) / 100), voucher.maxDiscount)
      } else if (voucher.discountType === 'flat') {
        discount = voucher.amount
      }
    }
    const totalPrice = Math.max(0, subtotal + pickupFee - discount)
    return { laundry, service, subtotal, pickupFee, discount, voucher, voucherWarning, totalPrice }
  }

  const proceedToPayment = () => {
    const summary = computeCheckoutSummary()
    const draft = state.checkoutDraft
    const pendingOrder = {
      id: `CL-${Math.floor(2100 + Math.random() * 899)}`,
      laundryId: summary.laundry.id,
      laundryName: summary.laundry.name,
      serviceKey: summary.service.key,
      serviceName: summary.service.name,
      unit: summary.service.unit,
      quantity: draft.quantity,
      unitPrice: summary.service.price,
      pickupFee: summary.pickupFee,
      discount: summary.discount,
      voucherCode: summary.voucher ? summary.voucher.code : '',
      totalPrice: summary.totalPrice,
      pickupSlot: draft.pickupSlot,
      address: formatFullAddress(primaryAddress),
      notes: draft.notes,
      paymentMethod: draft.paymentMethod,
      etaText: summary.service.etaLabel,
    }
    navigate('S08', { patch: { pendingPaymentOrder: pendingOrder } })
  }

  const finalizePayment = (overrideMethod = null) => {
    const pending = state.pendingPaymentOrder
    if (!pending) return
    const finalOrder = {
      ...pending,
      paymentMethod: overrideMethod || pending.paymentMethod,
      stageIndex: 0,
      status: 'active',
      createdAt: 'Baru saja',
      courierName: 'Mas Riko (Menunggu penjemputan)',
      reviewed: false,
    }
    const newNotif = {
      id: `notif-${Date.now()}`,
      category: 'order',
      title: `Pesanan ${finalOrder.id} dikonfirmasi`,
      body: `${finalOrder.laundryName} menjadwalkan jemput pada ${finalOrder.pickupSlot}.`,
      timeLabel: 'Baru saja',
      unread: true,
      targetScreen: 'S09',
      orderId: finalOrder.id,
    }
    setState((prev) => ({
      ...prev,
      orders: [finalOrder, ...prev.orders],
      selectedOrderId: finalOrder.id,
      pendingPaymentOrder: null,
      checkoutDraft: { ...prev.checkoutDraft, voucherCode: '' },
      notifications: [newNotif, ...prev.notifications],
      screen: 'S09',
    }))
    showToast(`Pesanan ${finalOrder.id} dibuat. Kurir dijadwalkan menjemput`)
  }

  const advanceOrderStatus = (orderId) => {
    let nextLabel = ''
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((order) => {
        if (order.id !== orderId || order.status !== 'active') return order
        const nextStage = Math.min(order.stageIndex + 1, ORDER_STAGES.length - 1)
        const isDone = nextStage === ORDER_STAGES.length - 1
        nextLabel = ORDER_STAGES[nextStage].label
        return {
          ...order,
          stageIndex: nextStage,
          status: isDone ? 'completed' : 'active',
          courierName: nextStage >= 1 ? 'Mas Riko (Kurir Kos)' : order.courierName,
          etaText: isDone ? 'Selesai baru saja' : order.etaText,
        }
      }),
    }))
    if (nextLabel) showToast(`Status ${orderId} diperbarui: ${nextLabel}.`, 'info')
  }

  const rescheduleOrder = (orderId, pickupSlot, updatedAddressText = null) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId
          ? { ...o, pickupSlot, ...(updatedAddressText ? { address: updatedAddressText } : {}) }
          : o
      ),
      screen: 'S09',
    }))
    showToast(`Jadwal jemput ${orderId} diubah ke ${pickupSlot}.`)
  }

  const requestCancelOrder = (orderId) => {
    setConfirmModal({
      title: `Batalkan Pesanan ${orderId}?`,
      message:
        'Pesanan yang dibatalkan tidak akan dijemput kurir. Tindakan ini tidak dapat dikembalikan setelah dikonfirmasi.',
      confirmLabel: 'Ya, Batalkan',
      cancelLabel: 'Kembali',
      onConfirm: () => {
        setState((prev) => ({
          ...prev,
          orders: prev.orders.map((o) =>
            o.id === orderId ? { ...o, status: 'cancelled', etaText: 'Dibatalkan pengguna' } : o
          ),
        }))
        setConfirmModal(null)
        showToast(`Pesanan ${orderId} telah dibatalkan.`, 'warning')
      },
    })
  }

  const sendChatMessage = (orderId, text) => {
    const clean = text.trim()
    if (!clean) return
    const nowStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.')
    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: clean, time: nowStr }
    setState((prev) => ({
      ...prev,
      chatThreads: {
        ...prev.chatThreads,
        [orderId]: [...(prev.chatThreads[orderId] || []), userMsg],
      },
    }))

    setTimeout(() => {
      const replyText = clean.toLowerCase().includes('pagar')
        ? 'Baik Kak, nanti saya titip rapi di dekat pagar kos dan saya kirim foto bukti via nota.'
        : clean.toLowerCase().includes('kamar')
        ? 'Siap Kak, sebentar lagi saya naik atau hubungi saat tiba di gerbang kos.'
        : 'Siap Kak, pesan sudah kami terima. Kurir segera merespons di lokasi penjemputan.'
      setState((prev) => ({
        ...prev,
        chatThreads: {
          ...prev.chatThreads,
          [orderId]: [
            ...(prev.chatThreads[orderId] || []),
            { id: `c-${Date.now()}`, sender: 'courier', text: replyText, time: nowStr },
          ],
        },
      }))
    }, 650)
  }

  const submitReview = (orderId, { rating, tags, text }) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId
          ? { ...o, reviewed: true, rating, reviewTags: tags, reviewText: text.trim() }
          : o
      ),
      screen: 'S15',
    }))
    showToast(`Ulasan ${rating} bintang untuk ${orderId} terkirim`)
  }

  const markNotificationRead = (notif) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notif.id ? { ...n, unread: false } : n
      ),
      ...(notif.orderId ? { selectedOrderId: notif.orderId } : {}),
    }))
    if (notif.targetScreen) navigate(notif.targetScreen)
  }

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }))
    showToast('Semua notifikasi ditandai sudah dibaca.', 'info')
  }

  const updateReminder = (patch) => {
    setState((prev) => ({
      ...prev,
      reminder: { ...prev.reminder, ...patch },
    }))
  }

  const orderFromReminder = () => {
    const laundry = MOCK_LAUNDRIES.find((l) => l.id === state.reminder.laundryId) || MOCK_LAUNDRIES[0]
    setSimulatedReminderBanner(false)
    openCheckout(laundry.id, {
      serviceKey: state.reminder.serviceKey,
      quantity: state.reminder.weightKg,
      notes: 'Jadwal cuci mingguan rutin',
    })
  }

  const updateFavoritePayment = (method) => {
    setState((prev) => ({
      ...prev,
      userProfile: { ...prev.userProfile, favoritePayment: method },
    }))
    showToast(`Metode bayar favorit diubah ke ${method}.`)
  }

  const requestLogout = () => {
    setConfirmModal({
      title: 'Keluar dari Akun Mahasiswa?',
      message: 'Anda dapat masuk kembali kapan saja menggunakan akun mahasiswa atau Mode Demo.',
      confirmLabel: 'Ya, Keluar',
      cancelLabel: 'Batal',
      onConfirm: () => {
        setState((prev) => ({ ...prev, isLoggedIn: false, screen: 'S02' }))
        setConfirmModal(null)
        showToast('Sesi berakhir. Silakan masuk kembali.', 'info')
      },
    })
  }

  const toggleTheme = (next) => {
    setTheme((prev) => {
      const target = next === 'dark' || next === 'light' ? next : (prev === 'dark' ? 'light' : 'dark')
      if (target !== prev) {
        showToast(target === 'dark' ? 'Tema gelap aktif' : 'Tema terang aktif', 'info')
      }
      return target
    })
  }

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(THEME_STORAGE_KEY)
    setState(DEFAULT_STATE)
    setTheme('light')
    setHistoryStack([])
    setSimulatedReminderBanner(false)
    setConfirmModal(null)
    showToast('Data demo dan tema berhasil direset ke kondisi awal.', 'info')
  }

  const activeOrders = state.orders.filter((o) => o.status === 'active')
  const pastOrders = state.orders.filter((o) => o.status !== 'active')
  const unreadNotifCount = state.notifications.filter((n) => n.unread).length

  return (
    <PrototypeContext.Provider
      value={{
        state,
        theme,
        setTheme,
        toggleTheme,
        primaryAddress,
        formatShortAddress,
        formatFullAddress,
        activeOrders,
        pastOrders,
        unreadNotifCount,
        navigate,
        goBack,
        loginUser,
        saveInitialAddress,
        addOrSelectAddress,
        openDetail,
        openCheckout,
        updateCheckoutDraft,
        applyVoucher,
        removeVoucher,
        computeCheckoutSummary,
        proceedToPayment,
        finalizePayment,
        advanceOrderStatus,
        rescheduleOrder,
        requestCancelOrder,
        sendChatMessage,
        submitReview,
        markNotificationRead,
        markAllNotificationsRead,
        updateReminder,
        orderFromReminder,
        updateFavoritePayment,
        requestLogout,
        resetDemo,
        toast,
        showToast,
        confirmModal,
        setConfirmModal,
        simulatedReminderBanner,
        setSimulatedReminderBanner,
        setSelectedOrderId: (id) => setState((p) => ({ ...p, selectedOrderId: id })),
        setReviewTargetOrderId: (id) => setState((p) => ({ ...p, reviewTargetOrderId: id })),
      }}
    >
      {children}
    </PrototypeContext.Provider>
  )
}

export function usePrototype() {
  const ctx = useContext(PrototypeContext)
  if (!ctx) throw new Error('usePrototype must be used inside PrototypeProvider')
  return ctx
}
