import { useEffect, useRef, useState } from 'react'
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  ReceiptText,
  Users,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  ChevronDown,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Wallet,
  CreditCard,
  Banknote,
  Menu,
  X,
  ArrowRight,
  Download,
  CalendarDays,
  Store,
  Truck,
  Smartphone,
  ShieldCheck,
  Building2,
  Activity,
  ClipboardList,
  LogOut,
  BookOpen,
  MessageCircle,
  Send,
  CircleHelp,
  Headphones,
} from 'lucide-react'
import './App.css'

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Point of Sale', icon: ShoppingCart },
  { label: 'Inventory', icon: Package },
  { label: 'Transactions', icon: ReceiptText },
  { label: 'Customers', icon: Users },
  { label: 'Suppliers', icon: Truck },
  { label: 'Expenses', icon: Wallet },
  { label: 'Reports', icon: ChartNoAxesCombined },
  { label: 'Platform Administration', icon: ShieldCheck },
]

const transactions = [
  { id: '#HS-2048', customer: 'Grace Wanjiku', initials: 'GW', product: 'Multiple items', date: '22 Dec, 2026', amount: 'KES 12,500', status: 'Completed', color: 'green' },
  { id: '#HS-2047', customer: 'Brian Otieno', initials: 'BO', product: 'Electronics', date: '22 Dec, 2026', amount: 'KES 8,200', status: 'Completed', color: 'green' },
  { id: '#HS-2046', customer: 'Mary Njeri', initials: 'MN', product: 'Home essentials', date: '22 Dec, 2026', amount: 'KES 3,450', status: 'Pending', color: 'orange' },
  { id: '#HS-2045', customer: 'David Mwangi', initials: 'DM', product: 'Accessories', date: '21 Dec, 2026', amount: 'KES 6,800', status: 'Completed', color: 'green' },
  { id: '#HS-2044', customer: 'Faith Achieng', initials: 'FA', product: 'Multiple items', date: '21 Dec, 2026', amount: 'KES 2,100', status: 'Refunded', color: 'red' },
]

const chartData = [
  { day: 'Mon', value: 48 },
  { day: 'Tue', value: 70 },
  { day: 'Wed', value: 56 },
  { day: 'Thu', value: 85 },
  { day: 'Fri', value: 64 },
  { day: 'Sat', value: 96 },
  { day: 'Sun', value: 76 },
]

const initialNotifications = [
  {
    id: 1,
    type: 'stock',
    title: 'Low stock alert',
    message: 'A product in your inventory is running low.',
    time: '10 minutes ago',
    page: 'Inventory',
    read: false,
  },
  {
    id: 2,
    type: 'sale',
    title: 'New sale recorded',
    message: 'Transaction #HS-2048 was completed successfully.',
    time: '35 minutes ago',
    page: 'Transactions',
    read: false,
  },
  {
    id: 3,
    type: 'billing',
    title: 'Subscription reminder',
    message: 'Review your subscription and billing details.',
    time: '2 hours ago',
    page: 'Subscription & Billing',
    read: false,
  },
  {
    id: 4,
    type: 'team',
    title: 'Team activity',
    message: 'Your business team settings are ready to review.',
    time: 'Yesterday',
    page: 'Settings',
    read: true,
  },
]
function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [period, setPeriod] = useState('This week')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarExpanded, setSidebarExpanded] = useState(true)
  const [searchOpen, setSearchOpen] = useState(false)
  const [autoExportReport, setAutoExportReport] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const unreadNotificationCount = notifications.filter(
    (notification) => !notification.read
  ).length
  const [isAuthenticated, setIsAuthenticated] = useState(true)

  const pageTitle = activePage === 'Overview' ? 'Business overview' : activePage

  if (!isAuthenticated) {
    return <AuthScreen onAuthenticated={() => setIsAuthenticated(true)} />
  }

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''} ${sidebarExpanded ? '' : 'sidebar-collapsed'}`}>
        <div className="brand">
          <div className="brand-mark">H</div>
          <div>
            <div className="brand-name">hesabu<span>.</span></div>
            <div className="brand-caption">BUSINESS MANAGEMENT</div>
          </div>
          <button
            type="button"
            className="sidebar-toggle"
            title={sidebarExpanded ? 'Minimize sidebar' : 'Expand sidebar'}
            aria-label={sidebarExpanded ? 'Minimize sidebar' : 'Expand sidebar'}
            onClick={() => {
              setSidebarExpanded((expanded) => !expanded)
              setProfileMenuOpen(false)
            }}
          >
            <Menu size={19} />
          </button>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <button className="workspace-selector">
          <div className="workspace-icon"><Store size={18} /></div>
          <div className="workspace-copy">
            <strong>My Business</strong>
            <span>Business account</span>
          </div>
          <ChevronDown size={16} />
        </button>

        <div className="nav-label">MENU</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.label}
                className={`nav-item ${activePage === item.label ? 'active' : ''}`}
                onClick={() => {
                  setActivePage(item.label)
                  setSidebarOpen(false)
                }}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.label}</span>
                {item.label === 'Transactions' && <span className="nav-count">5</span>}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="nav-label">PREFERENCES</div>
          <button
            className={`nav-item ${activePage === 'Settings' ? 'active' : ''}`}
            onClick={() => {
              setActivePage('Settings')
              setSidebarOpen(false)
            }}
          >
            <Settings size={19} strokeWidth={1.8} />
            <span>Settings</span>
          </button>

          <button
            className={`nav-item ${activePage === 'Subscription & Billing' ? 'active' : ''}`}
            onClick={() => {
              setActivePage('Subscription & Billing')
              setSidebarOpen(false)
            }}
          >
            <CreditCard size={19} strokeWidth={1.8} />
            <span>Subscription & Billing</span>
          </button>

          <div className="help-card">
            <div className="help-icon">?</div>
            <strong>Need a hand?</strong>
            <p>Visit our help centre for guidance.</p>
            <button onClick={() => setActivePage('Help Centre')}>
              Visit help centre <ArrowRight size={14} />
            </button>
          </div>

          <div className="profile-area">
            <button
              type="button"
              className="profile"
              aria-label="Open account menu"
              aria-expanded={profileMenuOpen}
              onClick={() => setProfileMenuOpen((open) => !open)}
            >
              <div className="profile-avatar">A</div>
              <div className="profile-info">
                <strong>Business Admin</strong>
                <span>Administrator</span>
              </div>
              <MoreHorizontal size={20} />
            </button>

            {profileMenuOpen && (
              <div className="profile-menu">
                <div className="profile-menu-heading">
                  <strong>Business Admin</strong>
                  <span>Administrator account</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActivePage('Settings')
                    setProfileMenuOpen(false)
                    setSidebarOpen(false)
                  }}
                >
                  <Users size={16} />
                  My Account
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActivePage('Settings')
                    setProfileMenuOpen(false)
                    setSidebarOpen(false)
                  }}
                >
                  <Settings size={16} />
                  Settings
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActivePage('Subscription & Billing')
                    setProfileMenuOpen(false)
                    setSidebarOpen(false)
                  }}
                >
                  <CreditCard size={16} />
                  Subscription & Billing
                </button>

                <div className="profile-menu-divider" />

                <button
                  type="button"
                  className="profile-signout"
                  onClick={() => {
                    setProfileMenuOpen(false)
                    setIsAuthenticated(false)
                  }}
                >
                  <LogOut size={16} />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}>
              <Menu size={22} />
            </button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{activePage}</strong></div>
          </div>

          <div className="topbar-actions">
            <button className="search-button" onClick={() => setSearchOpen(true)}>
              <Search size={18} />
              <span>Search anything...</span>
              <kbd>? K</kbd>
            </button>
            <div className="notification-wrapper">
              <button
                className="notification-button"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => setNotificationsOpen((open) => !open)}
              >
                <Bell size={19} />
                {unreadNotificationCount > 0 && (
                  <>
                    <i />
                    <span className="notification-count">
                      {unreadNotificationCount}
                    </span>
                  </>
                )}
              </button>

              {notificationsOpen && (
                <div className="notification-panel">
                  <div className="notification-panel-header">
                    <div>
                      <strong>Notifications</strong>
                      <span>
                        {unreadNotificationCount} unread notification{unreadNotificationCount === 1 ? '' : 's'}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="notification-close"
                      aria-label="Close notifications"
                      onClick={() => setNotificationsOpen(false)}
                    >
                      <X size={17} />
                    </button>
                  </div>

                  {unreadNotificationCount > 0 && (
                    <button
                      type="button"
                      className="notification-mark-all"
                      onClick={() =>
                        setNotifications((current) =>
                          current.map((item) => ({ ...item, read: true }))
                        )
                      }
                    >
                      Mark all as read
                    </button>
                  )}

                  <div className="notification-list">
                    {notifications.length === 0 ? (
                      <div className="notification-empty">
                        <Bell size={25} />
                        <strong>You're all caught up</strong>
                        <p>You don't have any notifications right now.</p>
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <div
                          className={`notification-item ${notification.read ? '' : 'unread'}`}
                          key={notification.id}
                        >
                          <button
                            type="button"
                            className="notification-content"
                            onClick={() => {
                              setNotifications((current) =>
                                current.map((item) =>
                                  item.id === notification.id
                                    ? { ...item, read: true }
                                    : item
                                )
                              )
                              setActivePage(notification.page)
                              setNotificationsOpen(false)
                            }}
                          >
                            <span className={`notification-icon ${notification.type}`}>
                              {notification.type === 'stock' && <Package size={17} />}
                              {notification.type === 'sale' && <ReceiptText size={17} />}
                              {notification.type === 'billing' && <CreditCard size={17} />}
                              {notification.type === 'team' && <Users size={17} />}
                            </span>
                            <span className="notification-copy">
                              <strong>{notification.title}</strong>
                              <span>{notification.message}</span>
                              <small>{notification.time}</small>
                            </span>
                          </button>

                          <button
                            type="button"
                            className="notification-dismiss"
                            aria-label={`Dismiss ${notification.title}`}
                            onClick={() =>
                              setNotifications((current) =>
                                current.filter((item) => item.id !== notification.id)
                              )
                            }
                          >
                            <X size={15} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="notification-panel-footer">
                    Demo notifications · Not live alerts
                  </div>
                </div>
              )}
            </div>
            <div className="topbar-divider" />
            <div className="topbar-date">
              <CalendarDays size={17} />
              <span>22 December 2026</span>
            </div>
          </div>
        </header>

        {searchOpen && (
          <SearchOverlay
            onClose={() => setSearchOpen(false)}
            onNavigate={(page) => {
              setActivePage(page)
              setSearchOpen(false)
            }}
          />
        )}

        <div className="page-content">
          <section className="welcome-section">
            <div>
              <div className="eyebrow">TUESDAY, 22 DECEMBER 2026</div>
              <h1>{activePage === 'Overview' ? 'Good afternoon!' : pageTitle}</h1>
              <p>
                {activePage === 'Overview'
                  ? 'Here is what is happening with your business today.'
                  : `Manage and monitor your ${activePage.toLowerCase()} from one place.`}
              </p>
            </div>
            <div className="welcome-actions">
              <button className="button-secondary" onClick={() => { setAutoExportReport(true); setActivePage('Reports') }}>
                <Download size={17} /> Export report
              </button>
              <button className="button-primary" onClick={() => setActivePage('Point of Sale')}>
                <Plus size={18} /> New sale
              </button>
            </div>
          </section>

          {activePage === 'Overview' ? (
          <>
          <section className="metrics-grid">
            <MetricCard
              title="Total revenue"
              value="KES 248,650"
              change="12.8%"
              description="vs. previous week"
              icon={Wallet}
              positive
            />
            <MetricCard
              title="Total transactions"
              value="1,284"
              change="8.2%"
              description="vs. previous week"
              icon={ReceiptText}
              positive
            />
            <MetricCard
              title="Average order value"
              value="KES 1,940"
              change="3.4%"
              description="vs. previous week"
              icon={CreditCard}
              positive
            />
            <MetricCard
              title="Outstanding payments"
              value="KES 18,400"
              change="2.1%"
              description="vs. previous week"
              icon={Banknote}
              positive={false}
            />
          </section>

          <section className="dashboard-grid">
            <div className="panel revenue-panel">
              <div className="panel-header">
                <div>
                  <h2>Revenue overview</h2>
                  <p>Monitor your business revenue over time.</p>
                </div>
                <select value={period} onChange={(event) => setPeriod(event.target.value)}>
                  <option>This week</option>
                  <option>This month</option>
                  <option>This year</option>
                </select>
              </div>

              <div className="chart-summary">
                <div className="chart-total">KES 248,650</div>
                <div className="chart-change"><ArrowUpRight size={15} /> 12.8%</div>
                <span>compared to last period</span>
              </div>

              <div className="chart">
                <div className="chart-y-labels">
                  <span>100k</span>
                  <span>75k</span>
                  <span>50k</span>
                  <span>25k</span>
                  <span>0</span>
                </div>
                <div className="chart-plot">
                  <div className="chart-grid-lines">
                    {[0, 1, 2, 3, 4].map((line) => <span key={line} />)}
                  </div>
                  <div className="chart-bars">
                    {chartData.map((item) => (
                      <div className="bar-column" key={item.day}>
                        <div className="bar-track">
                          <div className={`bar ${item.day === 'Sat' ? 'bar-highlight' : ''}`} style={{ height: `${item.value}%` }} />
                        </div>
                        <span>{item.day}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="chart-legend"><span /> Revenue</div>
            </div>

            <div className="panel payment-panel">
              <div className="panel-header">
                <div>
                  <h2>Payment methods</h2>
                  <p>How customers pay you.</p>
                </div>
                <button className="icon-button" aria-label="More options"><MoreHorizontal size={20} /></button>
              </div>

              <div className="payment-total">
                <span>Total collected</span>
                <strong>KES 248,650</strong>
              </div>

              <div className="payment-bar">
                <span className="payment-mpesa" />
                <span className="payment-cash" />
                <span className="payment-card" />
                <span className="payment-bank" />
              </div>

              <div className="payment-list">
                <PaymentRow color="mpesa" label="M-Pesa" amount="KES 161,622" percentage="65%" />
                <PaymentRow color="cash" label="Cash" amount="KES 49,730" percentage="20%" />
                <PaymentRow color="card" label="Card" amount="KES 24,865" percentage="10%" />
                <PaymentRow color="bank" label="Bank transfer" amount="KES 12,433" percentage="5%" />
              </div>
            </div>
          </section>

          <section className="panel transactions-panel">
            <div className="panel-header transactions-heading">
              <div>
                <h2>Recent transactions</h2>
                <p>A quick look at your latest business activity.</p>
              </div>
              <button className="view-all" onClick={() => setActivePage('Transactions')}>
                View all <ArrowRight size={16} />
              </button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>TRANSACTION</th>
                    <th>CUSTOMER</th>
                    <th>PRODUCT</th>
                    <th>DATE</th>
                    <th>AMOUNT</th>
                    <th>STATUS</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="transaction-id">{transaction.id}</td>
                      <td>
                        <div className="customer-cell">
                          <div className="customer-avatar">{transaction.initials}</div>
                          <strong>{transaction.customer}</strong>
                        </div>
                      </td>
                      <td>{transaction.product}</td>
                      <td>{transaction.date}</td>
                      <td className="amount-cell">{transaction.amount}</td>
                      <td><span className={`status status-${transaction.color}`}>{transaction.status}</span></td>
                      <td><button className="icon-button"><MoreHorizontal size={18} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          </>
          ) : (
            <ModulePage page={activePage} autoExport={autoExportReport} onExportComplete={() => setAutoExportReport(false)} />
          )}

          <footer className="footer">
            <span>Copyright (c) 2026 HESABU. All rights reserved.</span>
            <span>Business management, simplified.</span>
          </footer>
        </div>
      </main>
    </div>
  )
}


function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('signin')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <main className="auth-screen">
      <section className="auth-brand-panel">
        <div className="auth-brand">
          <div className="brand-mark">H</div>
          <div>
            <div className="brand-name">hesabu<span>.</span></div>
            <div className="brand-caption">BUSINESS MANAGEMENT</div>
          </div>
        </div>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">ONE PLATFORM. EVERY BUSINESS.</span>
          <h1>Run your business with clarity and confidence.</h1>
          <p>
            Manage sales, inventory, customers and business performance
            from one organised workspace.
          </p>
          <div className="auth-feature">
            <ShieldCheck size={19} />
            <span>One place for your business operations.</span>
          </div>
        </div>

        <span className="auth-brand-footer">
          HESABU · BUSINESS MANAGEMENT, SIMPLIFIED.
        </span>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-container">
          <div className="auth-mobile-brand">
            <div className="brand-mark">H</div>
            <strong>hesabu<span>.</span></strong>
          </div>

          <div className="auth-heading">
            <span className="auth-eyebrow">WELCOME TO HESABU</span>
            <h2>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h2>
            <p>
              {mode === 'signin'
                ? 'Sign in to continue to your business workspace.'
                : 'Get started with your HESABU business workspace.'}
            </p>
          </div>

          <div className="auth-mode-switch">
            <button
              type="button"
              className={mode === 'signin' ? 'active' : ''}
              onClick={() => setMode('signin')}
            >
              Sign In
            </button>
            <button
              type="button"
              className={mode === 'signup' ? 'active' : ''}
              onClick={() => setMode('signup')}
            >
              Create Account
            </button>
          </div>

          <form
            className="auth-form"
            onSubmit={(event) => {
              event.preventDefault()
              onAuthenticated()
            }}
          >
            {mode === 'signup' && (
              <>
                <label>
                  Full name
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />
                </label>

                <label>
                  Business name
                  <input
                    type="text"
                    placeholder="Enter your business name"
                    required
                  />
                </label>
              </>
            )}

            <label>
              Email address
              <input
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label>
              Password
              <div className="auth-password-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>

            {mode === 'signin' && (
              <div className="auth-form-options">
                <label className="auth-remember">
                  <input type="checkbox" />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => alert('Password recovery will be connected when authentication is implemented.')}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="auth-submit">
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="auth-demo-note">
            <ShieldCheck size={15} />
            Demo environment. Authentication is not connected to a server yet.
          </p>

          <p className="auth-switch-text">
            {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}
            {' '}
            <button
              type="button"
              onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
            >
              {mode === 'signin' ? 'Create Account' : 'Sign In'}
            </button>
          </p>

          <span className="auth-copyright">
            © 2026 HESABU. All rights reserved.
          </span>
        </div>
      </section>
    </main>
  )
}

function SearchOverlay({ onClose, onNavigate }) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()

  const results = [
    ...navigation.map((item) => ({
      label: item.label,
      detail: 'Open workspace section',
      page: item.label,
      icon: item.icon,
    })),
    ...transactions.map((transaction) => ({
      label: `${transaction.customer} — ${transaction.id}`,
      detail: `${transaction.product} · ${transaction.amount} · ${transaction.status}`,
      page: 'Transactions',
      icon: ReceiptText,
    })),
  ].filter((item) => {
    const searchableText = `${item.label} ${item.detail}`.toLowerCase()
    return !normalizedQuery || searchableText.includes(normalizedQuery)
  })

  return (
    <div
      className="search-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="global-search-title"
      >
        <div className="search-dialog-header">
          <div className="search-input-wrap">
            <Search size={20} />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search pages, customers or transactions..."
              aria-label="Search HESABU"
            />
          </div>

          <button
            type="button"
            className="search-close-button"
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={19} />
          </button>
        </div>

        <div className="search-results">
          <div className="search-results-heading">
            <span id="global-search-title">SEARCH RESULTS</span>
            <span>{results.length} results</span>
          </div>

          {results.length > 0 ? (
            results.map((result, index) => {
              const Icon = result.icon

              return (
                <button
                  type="button"
                  className="search-result-item"
                  key={`${result.page}-${result.label}-${index}`}
                  onClick={() => onNavigate(result.page)}
                >
                  <span className="search-result-icon">
                    <Icon size={18} />
                  </span>

                  <span className="search-result-copy">
                    <strong>{result.label}</strong>
                    <small>{result.detail}</small>
                  </span>

                  <ArrowRight size={16} />
                </button>
              )
            })
          ) : (
            <div className="search-empty-state">
              <Search size={25} />
              <strong>No matching results</strong>
              <p>Try another name, transaction reference or section.</p>
            </div>
          )}
        </div>

        <div className="search-dialog-footer">
          Search covers workspace sections and recent dashboard transactions.
        </div>
      </section>
    </div>
  )
}
function ModulePage({ page, autoExport = false, onExportComplete }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [barcodeInput, setBarcodeInput] = useState('')
  const [barcodeMessage, setBarcodeMessage] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState([])
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('M-Pesa')
  const [completedSale, setCompletedSale] = useState(null)
  const [reportPeriod, setReportPeriod] = useState('This month')
  const autoExportHandled = useRef(false)

  // HESABU_SUBSCRIPTION_STATE

  const defaultSubscription = {
    plan: 'Professional',
    price: 2500,
    billingCycle: 'Monthly',
    status: 'Demo active',
    renewalDate: '22 January 2027',
    paymentMethod: 'M-Pesa',
    cancelAtPeriodEnd: false,
    billingHistory: [
      {
        id: 'INV-2026-003',
        date: '22 December 2026',
        description: 'Professional plan - Monthly',
        amount: 2500,
        status: 'Paid',
      },
      {
        id: 'INV-2026-002',
        date: '22 November 2026',
        description: 'Professional plan - Monthly',
        amount: 2500,
        status: 'Paid',
      },
      {
        id: 'INV-2026-001',
        date: '22 October 2026',
        description: 'Professional plan - Monthly',
        amount: 2500,
        status: 'Paid',
      },
    ],
  }

  function loadSubscription() {
    try {
      const savedSubscription = localStorage.getItem('hesabu-subscription')

      if (savedSubscription) {
        const savedData = JSON.parse(savedSubscription)

        const mergedSubscription = {
          ...defaultSubscription,
          ...savedData,
        }

        const standardPrices = {
          Free: { monthly: 0, annually: 0 },
          Starter: { monthly: 1000, annually: 10000 },
          Professional: { monthly: 2500, annually: 25000 },
          Enterprise: { monthly: 4000, annually: 40000 },
        }

        const cycle =
          mergedSubscription.billingCycle === 'Annually'
            ? 'annually'
            : 'monthly'

        const basePrice =
          standardPrices[mergedSubscription.plan]?.[cycle]

        if (basePrice !== undefined) {
          const branchCount = Math.max(
            0,
            Math.floor(Number(mergedSubscription.additionalBranches) || 0)
          )

          const userCount = Math.max(
            0,
            Math.floor(Number(mergedSubscription.additionalUsers) || 0)
          )

          const branchRate = cycle === 'annually' ? 10000 : 1000
          const userRate = cycle === 'annually' ? 2000 : 200

          mergedSubscription.price =
            basePrice +
            (mergedSubscription.plan === 'Free'
              ? 0
              : branchCount * branchRate + userCount * userRate)
        }

        if (
          !['M-Pesa', 'Card'].includes(mergedSubscription.paymentMethod)
        ) {
          mergedSubscription.paymentMethod = 'M-Pesa'
        }

        if (Array.isArray(mergedSubscription.billingHistory)) {
          mergedSubscription.billingHistory =
            mergedSubscription.billingHistory.map((invoice) => {
              if (
                invoice.description === 'Professional plan - Monthly' &&
                invoice.amount === 3500
              ) {
                return { ...invoice, amount: 2500 }
              }

              return invoice
            })
        }

        return mergedSubscription
      }
    } catch (error) {
      console.error('Could not load HESABU subscription:', error)
    }

    return defaultSubscription
  }

  const [subscriptionData, setSubscriptionData] = useState(loadSubscription)
  const [billingPaymentMethod, setBillingPaymentMethod] = useState(
    subscriptionData.paymentMethod
  )
  const [subscriptionNotice, setSubscriptionNotice] = useState('')
  const [selectedBillingCycle, setSelectedBillingCycle] = useState(
    subscriptionData.billingCycle === 'Annually' ? 'Annually' : 'Monthly'
  )
  const [additionalBranches, setAdditionalBranches] = useState(
    Number(subscriptionData.additionalBranches) || 0
  )
  const [additionalUsers, setAdditionalUsers] = useState(
    Number(subscriptionData.additionalUsers) || 0
  )

  const [pendingSubscription, setPendingSubscription] = useState(null)
  const [checkoutPaymentMethod, setCheckoutPaymentMethod] = useState(
    subscriptionData.paymentMethod
  )
  const [checkoutError, setCheckoutError] = useState('')
  const [checkoutBillingDetails, setCheckoutBillingDetails] = useState({
    businessName: '',
    billingEmail: '',
    phone: '',
    address: '',
    kraPin: '',
  })
  // END HESABU_SUBSCRIPTION_STATE

  // HESABU_SUBSCRIPTION_LOGIC

  const subscriptionPlans = [
    {
      name: 'Free',
      monthlyPrice: 0,
      annualPrice: 0,
      description: 'For businesses getting started.',
      features: [
        '1 business account',
        '1 branch',
        '1 user',
        'Up to 100 products',
        'Basic POS and sales recording',
        'Basic inventory and customer records',
        'Daily sales summary',
        'Self-service support',
      ],
    },
    {
      name: 'Starter',
      monthlyPrice: 1000,
      annualPrice: 10000,
      description: 'For small businesses building their operations.',
      features: [
        '1 business account',
        '1 branch',
        'Up to 3 users',
        'Up to 2,000 products',
        'POS and checkout',
        'Cash and M-Pesa payment recording',
        'Inventory and stock adjustments',
        'Customers and suppliers',
        'Expenses and standard reports',
        'Email support',
      ],
    },
    {
      name: 'Professional',
      monthlyPrice: 2500,
      annualPrice: 25000,
      description: 'For established and expanding businesses.',
      features: [
        '1 business account',
        'Up to 3 branches',
        'Up to 10 users',
        'Up to 10,000 products',
        'Everything in Starter',
        'Stock transfers between branches',
        'Purchase orders and stock receiving',
        'Advanced inventory management',
        'Staff roles and permissions',
        'Advanced reports and analytics',
        'Customer credit management',
        'Multiple and split payment methods',
        'Priority support',
      ],
    },
    {
      name: 'Enterprise',
      monthlyPrice: 4000,
      annualPrice: 40000,
      enterprisePrice: true,
      description: 'For complex and large-scale business operations.',
      features: [
        'Custom branch and user capacity',
        'Everything in Professional',
        'Consolidated multi-branch reporting',
        'Central inventory management',
        'Advanced approvals and audit trails',
        'Custom roles and permissions',
        'API access and integrations',
        'Dedicated onboarding',
        'Priority technical support',
        'Custom implementation',
      ],
    },
  ]

  function saveSubscriptionData(nextData, notice) {
    try {
      localStorage.setItem(
        'hesabu-subscription',
        JSON.stringify(nextData)
      )

      setSubscriptionData(nextData)
      setBillingPaymentMethod(nextData.paymentMethod)
      setSelectedBillingCycle(nextData.billingCycle === 'Annually' ? 'Annually' : 'Monthly')
      setSubscriptionNotice(notice)
      return true
    } catch (error) {
      console.error('Could not save HESABU subscription:', error)
      alert('Your subscription changes could not be saved in this browser.')
      return false
    }
  }

  function beginSubscriptionCheckout(nextSubscription) {
    setPendingSubscription(nextSubscription)
    setCheckoutPaymentMethod(billingPaymentMethod)
    setCheckoutError('')
    setSubscriptionNotice('')
  }

  function selectSubscriptionPlan(plan) {
    if (plan.name === subscriptionData.plan) {
      setSubscriptionNotice('This is already your current plan.')
      return
    }

    const annual = selectedBillingCycle === 'Annually'
    const selectedPlan = subscriptionPlans.find(
      (item) => item.name === plan.name
    )

    if (!selectedPlan) {
      setSubscriptionNotice('The selected subscription plan could not be found.')
      return
    }

    const branchCount =
      plan.name === 'Free'
        ? 0
        : Math.max(0, Math.floor(Number(additionalBranches) || 0))

    const userCount =
      plan.name === 'Free'
        ? 0
        : Math.max(0, Math.floor(Number(additionalUsers) || 0))

    const basePrice = annual
      ? selectedPlan.annualPrice
      : selectedPlan.monthlyPrice

    const branchRate = annual ? 10000 : 1000
    const userRate = annual ? 2000 : 200

    const nextPrice =
      basePrice +
      (plan.name === 'Free'
        ? 0
        : branchCount * branchRate + userCount * userRate)

    const nextSubscription = {
      ...subscriptionData,
      plan: plan.name,
      price: nextPrice,
      billingCycle: selectedBillingCycle,
      additionalBranches: branchCount,
      additionalUsers: userCount,
      cancelAtPeriodEnd: false,
      paymentMethod: billingPaymentMethod,
    }

    beginSubscriptionCheckout(nextSubscription)
  }

  function saveSubscriptionAddons() {
    const branchCount = Math.max(
      0,
      Math.floor(Number(additionalBranches) || 0)
    )

    const userCount = Math.max(
      0,
      Math.floor(Number(additionalUsers) || 0)
    )

    if (
      subscriptionData.plan === 'Free' &&
      (branchCount > 0 || userCount > 0)
    ) {
      setSubscriptionNotice(
        'Additional paid capacity requires a Starter, Professional or Enterprise subscription.'
      )
      return
    }

    const hasChanges =
      selectedBillingCycle !== subscriptionData.billingCycle ||
      branchCount !== (Number(subscriptionData.additionalBranches) || 0) ||
      userCount !== (Number(subscriptionData.additionalUsers) || 0)

    if (!hasChanges) {
      setSubscriptionNotice('There are no billing changes to check out.')
      return
    }

    const basePlan = subscriptionPlans.find(
      (plan) => plan.name === subscriptionData.plan
    )

    const basePrice = basePlan
      ? selectedBillingCycle === 'Annually'
        ? basePlan.annualPrice
        : basePlan.monthlyPrice
      : 0

    const branchRate = selectedBillingCycle === 'Annually' ? 10000 : 1000
    const userRate = selectedBillingCycle === 'Annually' ? 2000 : 200

    const nextPrice =
      basePrice +
      (subscriptionData.plan === 'Free'
        ? 0
        : branchCount * branchRate + userCount * userRate)

    const nextSubscription = {
      ...subscriptionData,
      billingCycle: selectedBillingCycle,
      additionalBranches: branchCount,
      additionalUsers: userCount,
      price: nextPrice,
    }

    beginSubscriptionCheckout(nextSubscription)
  }
  function completeSubscriptionCheckout() {
    const businessName = checkoutBillingDetails.businessName.trim()
    const billingEmail = checkoutBillingDetails.billingEmail.trim()
    const phone = checkoutBillingDetails.phone.trim()

    if (!businessName || !billingEmail || !phone) {
      setCheckoutError(
        'Please enter your business name, billing email and phone number.'
      )
      return
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingEmail)

    if (!emailIsValid) {
      setCheckoutError('Please enter a valid billing email address.')
      return
    }

    const isFreePlan = pendingSubscription.price === 0
    const subtotal = pendingSubscription.price
    const vat = isFreePlan ? 0 : Math.round(subtotal * 0.16)
    const total = subtotal + vat

    const renewalDate = new Date()

    if (pendingSubscription.billingCycle === 'Annually') {
      renewalDate.setFullYear(renewalDate.getFullYear() + 1)
    } else {
      renewalDate.setMonth(renewalDate.getMonth() + 1)
    }

    const nextData = {
      ...pendingSubscription,
      paymentMethod: isFreePlan ? 'None' : checkoutPaymentMethod,
      status: 'Demo active',
      renewalDate: renewalDate.toLocaleDateString('en-KE', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      cancelAtPeriodEnd: false,
      billingDetails: {
        businessName,
        billingEmail,
        phone,
        address: checkoutBillingDetails.address.trim(),
        kraPin: checkoutBillingDetails.kraPin.trim(),
      },
      billingHistory: [
        {
          id: `DEMO-${Date.now()}`,
          date: new Date().toLocaleDateString('en-KE', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
          }),
          description: `${pendingSubscription.plan} plan - ${pendingSubscription.billingCycle}`,
          amount: total,
          status: 'Demo - not paid',
          subtotal,
          vat,
          total,
        },
        ...(subscriptionData.billingHistory || []),
      ],
    }

    const saved = saveSubscriptionData(
      nextData,
      isFreePlan
        ? 'Your Free plan has been activated in demonstration mode.'
        : 'Your subscription has been activated in demonstration mode. No payment was processed.'
    )

    if (saved) {
      setPendingSubscription(null)
      setCheckoutError('')
    }
  }

  function simulateSubscriptionPaymentFailure() {
    setCheckoutError(
      'Demonstration payment failed. Your existing subscription has not been changed.'
    )
  }
  function cancelSubscription() {
    if (subscriptionData.cancelAtPeriodEnd) {
      setSubscriptionNotice('Your subscription is already scheduled for cancellation.')
      return
    }

    const confirmed = window.confirm(
      'Schedule your subscription for cancellation at the end of the current billing period?'
    )

    if (!confirmed) return

    const nextSubscription = {
      ...subscriptionData,
      cancelAtPeriodEnd: true,
    }

    saveSubscriptionData(
      nextSubscription,
      'Your subscription is scheduled to end on the renewal date.'
    )
  }

  function resumeSubscription() {
    const nextSubscription = {
      ...subscriptionData,
      cancelAtPeriodEnd: false,
    }

    saveSubscriptionData(
      nextSubscription,
      'Subscription renewal has been re-enabled in this demonstration.'
    )
  }

  function updateBillingPaymentMethod() {
    const nextSubscription = {
      ...subscriptionData,
      paymentMethod: billingPaymentMethod,
    }

    saveSubscriptionData(
      nextSubscription,
      'Your preferred billing payment method has been saved.'
    )
  }

  function downloadBillingInvoice(invoice) {
    const csvRows = [
      ['Invoice number', 'Date', 'Description', 'Amount (KES)', 'Status'],
      [
        invoice.id,
        invoice.date,
        invoice.description,
        invoice.amount,
        invoice.status,
      ],
    ]

    const csvContent = csvRows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')
      )
      .join('\n')

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `${invoice.id}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  // END HESABU_SUBSCRIPTION_LOGIC

  // HESABU_SETTINGS_STATE
  const defaultSettings = {
    business: {
      name: 'HESABU Demo Store',
      industry: 'Retail',
      email: 'business@example.com',
      phone: '+254 700 000 000',
      address: 'Nairobi, Kenya',
      website: '',
      taxNumber: '',
    },
    branches: [
      {
        id: 1,
        name: 'Main Branch',
        location: 'Nairobi',
        phone: '+254 700 000 000',
        status: 'Active',
      },
    ],
    team: [
      {
        id: 1,
        name: 'Business Owner',
        email: 'owner@example.com',
        role: 'Owner',
        status: 'Active',
      },
      {
        id: 2,
        name: 'Store Manager',
        email: 'manager@example.com',
        role: 'Manager',
        status: 'Active',
      },
    ],
    payments: {
      cash: true,
      mpesa: true,
      card: true,
      bank: true,
      defaultMethod: 'M-Pesa',
    },
    tax: {
      enabled: true,
      name: 'VAT',
      rate: '16',
      inclusive: false,
      receiptPrefix: 'HS',
      nextReceiptNumber: '2049',
      showBusinessAddress: true,
      showTaxNumber: true,
    },
    preferences: {
      currency: 'KES',
      timezone: 'Africa/Nairobi',
      language: 'English',
      dateFormat: 'DD/MM/YYYY',
      lowStockAlert: true,
      emailNotifications: true,
    },
  }

  function loadBusinessSettings() {
    try {
      const savedSettings = localStorage.getItem('hesabu-business-settings')

      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings)

        return {
          ...defaultSettings,
          ...parsedSettings,
          business: {
            ...defaultSettings.business,
            ...parsedSettings.business,
          },
          payments: {
            ...defaultSettings.payments,
            ...parsedSettings.payments,
          },
          tax: {
            ...defaultSettings.tax,
            ...parsedSettings.tax,
          },
          preferences: {
            ...defaultSettings.preferences,
            ...parsedSettings.preferences,
          },
        }
      }
    } catch (error) {
      console.error('Could not load HESABU settings:', error)
    }

    return defaultSettings
  }

  const [settingsData, setSettingsData] = useState(loadBusinessSettings)
  const [settingsSection, setSettingsSection] = useState('Business Profile')
  const [settingsSaved, setSettingsSaved] = useState(false)
  const [branchForm, setBranchForm] = useState({
    name: '',
    location: '',
    phone: '',
  })

  const [teamForm, setTeamForm] = useState({
    name: '',
    email: '',
    role: 'Cashier',
  })


  function updateSettings(section, field, value) {
    setSettingsData((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }))

    setSettingsSaved(false)
  }

  function saveBusinessSettings(event) {
    event.preventDefault()

    try {
      localStorage.setItem(
        'hesabu-business-settings',
        JSON.stringify(settingsData)
      )

      setSettingsSaved(true)
    } catch (error) {
      console.error('Could not save HESABU settings:', error)
      alert('Settings could not be saved in this browser.')
    }
  }


  // HESABU_BRANCH_TEAM_LOGIC

  function addBusinessBranch(event) {
    event.preventDefault()

    const branchName = branchForm.name.trim()
    const branchLocation = branchForm.location.trim()

    if (!branchName || !branchLocation) {
      alert('Please provide the branch name and location.')
      return
    }

    if (settingsData.branches.some(
      (branch) => branch.name.toLowerCase() === branchName.toLowerCase()
    )) {
      alert('A branch with this name already exists.')
      return
    }

    setSettingsData((current) => ({
      ...current,
      branches: [
        ...current.branches,
        {
          id: Date.now(),
          name: branchName,
          location: branchLocation,
          phone: branchForm.phone.trim(),
          status: 'Active',
        },
      ],
    }))

    setBranchForm({ name: '', location: '', phone: '' })
    setSettingsSaved(false)
  }

  function removeBusinessBranch(branchId) {
    if (settingsData.branches.length <= 1) {
      alert('Your business must have at least one branch.')
      return
    }

    const branch = settingsData.branches.find(
      (item) => item.id === branchId
    )

    if (!branch) return

    if (!window.confirm(`Remove ${branch.name} from your branches?`)) {
      return
    }

    setSettingsData((current) => ({
      ...current,
      branches: current.branches.filter((item) => item.id !== branchId),
    }))

    setSettingsSaved(false)
  }

  function addTeamMember(event) {
    event.preventDefault()

    const memberName = teamForm.name.trim()
    const memberEmail = teamForm.email.trim().toLowerCase()

    if (!memberName || !memberEmail) {
      alert('Please provide the staff member name and email.')
      return
    }

    if (settingsData.team.some(
      (member) => member.email.toLowerCase() === memberEmail
    )) {
      alert('A team member with this email already exists.')
      return
    }

    setSettingsData((current) => ({
      ...current,
      team: [
        ...current.team,
        {
          id: Date.now(),
          name: memberName,
          email: memberEmail,
          role: teamForm.role,
          status: 'Active',
        },
      ],
    }))

    setTeamForm({ name: '', email: '', role: 'Cashier' })
    setSettingsSaved(false)
  }

  function updateTeamMemberRole(memberId, newRole) {
    setSettingsData((current) => ({
      ...current,
      team: current.team.map((member) =>
        member.id === memberId
          ? { ...member, role: newRole }
          : member
      ),
    }))

    setSettingsSaved(false)
  }

  function toggleTeamMemberStatus(memberId) {
    setSettingsData((current) => ({
      ...current,
      team: current.team.map((member) =>
        member.id === memberId
          ? {
              ...member,
              status: member.status === 'Active' ? 'Inactive' : 'Active',
            }
          : member
      ),
    }))

    setSettingsSaved(false)
  }

  function removeTeamMember(memberId) {
    const member = settingsData.team.find(
      (item) => item.id === memberId
    )

    if (!member) return

    if (member.role === 'Owner') {
      alert('The business owner cannot be removed from the team.')
      return
    }

    if (!window.confirm(`Remove ${member.name} from the team?`)) {
      return
    }

    setSettingsData((current) => ({
      ...current,
      team: current.team.filter((item) => item.id !== memberId),
    }))

    setSettingsSaved(false)
  }

  // END HESABU_BRANCH_TEAM_LOGIC
  // END HESABU_SETTINGS_STATE
  // Inventory Management - frontend demonstration data
  const [inventoryProducts, setInventoryProducts] = useState([
    { id: 1, name: 'Wireless Mouse', sku: 'HES-001', category: 'Electronics', price: 1500, stock: 24 },
    { id: 2, name: 'Office Keyboard', sku: 'HES-002', category: 'Electronics', price: 2200, stock: 18 },
    { id: 3, name: 'Water Bottle', sku: 'HES-003', category: 'Accessories', price: 850, stock: 42 },
    { id: 4, name: 'USB-C Cable', sku: 'HES-004', category: 'Accessories', price: 650, stock: 5 },
    { id: 5, name: 'Laptop Stand', sku: 'HES-005', category: 'Electronics', price: 2500, stock: 12 },
    { id: 6, name: 'Headphones', sku: 'HES-006', category: 'Electronics', price: 4800, stock: 0 },
    { id: 7, name: 'Notebook', sku: 'HES-007', category: 'Stationery', price: 250, stock: 60 },
    { id: 8, name: 'Ballpoint Pen', sku: 'HES-008', category: 'Stationery', price: 80, stock: 100 },
    { id: 9, name: 'Desk Lamp', sku: 'HES-009', category: 'Accessories', price: 1800, stock: 15 },
  ])
  const [stockMovements, setStockMovements] = useState([])
  const [inventorySearch, setInventorySearch] = useState('')
  const [stockMovementSearch, setStockMovementSearch] = useState('')
  const [stockMovementType, setStockMovementType] = useState('All')
  const [inventoryCategory, setInventoryCategory] = useState('All')
  const [inventoryStatus, setInventoryStatus] = useState('All')
  const [inventoryModalOpen, setInventoryModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [inventoryForm, setInventoryForm] = useState({
    name: '',
    sku: '',
    category: 'Electronics',
    price: '',
    stock: '',
    brand: '',
    barcode: '',
    description: '',
    costPrice: '',
    reorderLevel: '10',
  imageData: '',
    additionalImages: [],
  })

  const inventoryCategories = [
    'All',
    ...new Set(inventoryProducts.map((product) => product.category)),
  ]

    const getProductReorderLevel = (product) =>
    Number.isInteger(product.reorderLevel) && product.reorderLevel >= 0
      ? product.reorderLevel
      : 10

  const isProductLowStock = (product) =>
    product.stock > 0 &&
    product.stock <= getProductReorderLevel(product)

  const isProductInStock = (product) =>
    product.stock > getProductReorderLevel(product)
const filteredInventory = inventoryProducts.filter((product) => {
    const term = inventorySearch.toLowerCase()
    const matchesSearch =
      product.name.toLowerCase().includes(term) ||
      product.sku.toLowerCase().includes(term)

    const matchesCategory =
      inventoryCategory === 'All' || product.category === inventoryCategory

    const matchesStatus =
      inventoryStatus === 'All' ||
      (inventoryStatus === 'In stock' && isProductInStock(product)) ||
      (inventoryStatus === 'Low stock' && isProductLowStock(product)) ||
      (inventoryStatus === 'Out of stock' && product.stock === 0)

    return matchesSearch && matchesCategory && matchesStatus
  })

  const inventoryValue = inventoryProducts.reduce(
    (sum, product) => sum + product.price * product.stock,
    0
  )
  const lowStockCount = inventoryProducts.filter(
    (product) => isProductLowStock(product)
  ).length
  const outOfStockCount = inventoryProducts.filter(
    (product) => product.stock === 0
  ).length

  function generateNextProductSku() {
    const existingNumbers = inventoryProducts.map((product) => {
      const match = String(product.sku || '').match(/^HES-(\d+)$/i)
      return match ? Number(match[1]) : 0
    })

    let nextNumber = Math.max(0, ...existingNumbers) + 1
    let candidate = `HES-${String(nextNumber).padStart(3, '0')}`

    while (
      inventoryProducts.some(
        (product) => product.sku.toLowerCase() === candidate.toLowerCase()
      )
    ) {
      nextNumber += 1
      candidate = `HES-${String(nextNumber).padStart(3, '0')}`
    }

    return candidate
  }
  function openInventoryModal(product = null) {
    setEditingProduct(product)

    setInventoryForm(product
      ? {
          name: product.name,
          sku: product.sku,
          category: product.category,
          price: String(product.price),
          stock: String(product.stock),
          brand: product.brand ?? '',
          barcode: product.barcode ?? '',
          description: product.description ?? '',
        imageData: product.imageData ?? '',
          additionalImages: Array.isArray(product.additionalImages) ? product.additionalImages : [],
          costPrice: product.costPrice == null ? '' : String(product.costPrice),
          reorderLevel: String(product.reorderLevel ?? 10),
        }
      : {
          name: '',
          sku: generateNextProductSku(),
          category: 'Electronics',
          price: '',
          stock: '',
          brand: '',
          barcode: '',
          description: '',
        imageData: '',
          additionalImages: [],
          costPrice: '',
          reorderLevel: '10',
        }
    )

    setInventoryModalOpen(true)
  }

  function handleMainProductImage(event) {
  const file = event.target.files?.[0]

  if (!file) return

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

  if (!allowedTypes.includes(file.type)) {
    alert('Please select a JPG, PNG or WebP image.')
    event.target.value = ''
    return
  }

  if (file.size > 5 * 1024 * 1024) {
    alert('The product image must not exceed 5 MB.')
    event.target.value = ''
    return
  }

  const reader = new FileReader()

  reader.onload = () => {
    setInventoryForm((current) => ({
      ...current,
      imageData: String(reader.result || ''),
    }))
  }

  reader.onerror = () => {
    alert('The image could not be read. Please try another image.')
    event.target.value = ''
  }

  reader.readAsDataURL(file)
}
async function handleAdditionalProductImages(event) {
    const files = Array.from(event.target.files || [])

    if (!files.length) return

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

    if (files.some((file) => !allowedTypes.includes(file.type))) {
      alert('Please select only JPG, PNG or WebP images.')
      event.target.value = ''
      return
    }

    if (files.some((file) => file.size > 5 * 1024 * 1024)) {
      alert('Each additional image must not exceed 5 MB.')
      event.target.value = ''
      return
    }

    if (files.length + inventoryForm.additionalImages.length > 5) {
      alert('You can add a maximum of 5 additional images.')
      event.target.value = ''
      return
    }

    try {
      const imageResults = await Promise.all(
        files.map((file) => new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(String(reader.result || ''))
          reader.onerror = () => reject(new Error('Image could not be read.'))
          reader.readAsDataURL(file)
        }))
      )

      setInventoryForm((current) => ({
        ...current,
        additionalImages: [
          ...current.additionalImages,
          ...imageResults,
        ],
      }))
    } catch {
      alert('One or more images could not be read. Please try again.')
    }

    event.target.value = ''
  }
  function recordStockMovement({
    productId,
    productName,
    sku,
    type,
    quantity,
    previousStock,
    newStock,
    reason,
    reference = 'Manual adjustment',
  }) {
    setStockMovements((current) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        productId,
        productName,
        sku,
        type,
        quantity,
        previousStock,
        newStock,
        reason,
        reference,
        date: new Date().toISOString(),
      },
      ...current,
    ])
  }
function saveInventoryProduct(event) {
    event.preventDefault()

    const productData = {
      name: inventoryForm.name.trim(),
      sku: inventoryForm.sku.trim().toUpperCase(),
      category: inventoryForm.category,
      price: Number(inventoryForm.price),
      stock: Number(inventoryForm.stock),
      brand: inventoryForm.brand.trim(),
      barcode: inventoryForm.barcode.trim(),
      description: inventoryForm.description.trim(),
    imageData: inventoryForm.imageData || '',
      additionalImages: inventoryForm.additionalImages || [],
      costPrice: inventoryForm.costPrice === ''
        ? null
        : Number(inventoryForm.costPrice),
      reorderLevel: Number(inventoryForm.reorderLevel),
    }

    if (
      !productData.name ||
      !productData.sku ||
      !Number.isFinite(productData.price) ||
      productData.price < 0 ||
      !Number.isInteger(productData.stock) ||
      productData.stock < 0 ||
      (productData.costPrice !== null &&
        (!Number.isFinite(productData.costPrice) || productData.costPrice < 0)) ||
      !Number.isInteger(productData.reorderLevel) ||
      productData.reorderLevel < 0
    ) {
      alert('Please enter valid product details.')
      return
    }

    const duplicateSku = inventoryProducts.some(
      (product) =>
        product.sku.toLowerCase() === productData.sku.toLowerCase() &&
        product.id !== editingProduct?.id
    )

    if (duplicateSku) {
      alert('A product with this SKU already exists.')
      return
    }

    const duplicateBarcode = productData.barcode &&
      inventoryProducts.some(
        (product) =>
          product.barcode &&
          product.barcode.toLowerCase() === productData.barcode.toLowerCase() &&
          product.id !== editingProduct?.id
      )

    if (duplicateBarcode) {
      alert('A product with this barcode already exists.')
      return
    }

    const previousStock = editingProduct ? Number(editingProduct.stock) : 0
    const newProductId = editingProduct?.id ?? Date.now()

    if (editingProduct && productData.stock !== previousStock) {
      recordStockMovement({
        productId: editingProduct.id,
        productName: productData.name,
        sku: productData.sku,
        type: productData.stock > previousStock ? 'Stock In' : 'Stock Out',
        quantity: Math.abs(productData.stock - previousStock),
        previousStock,
        newStock: productData.stock,
        reason: 'Stock quantity changed while editing product',
      })
    } else if (!editingProduct && productData.stock > 0) {
      recordStockMovement({
        productId: newProductId,
        productName: productData.name,
        sku: productData.sku,
        type: 'Opening Stock',
        quantity: productData.stock,
        previousStock: 0,
        newStock: productData.stock,
        reason: 'Initial product stock',
      })
    }
    if (editingProduct) {
      setInventoryProducts((current) =>
        current.map((product) =>
          product.id === editingProduct.id
            ? { ...product, ...productData }
            : product
        )
      )
    } else {
      setInventoryProducts((current) => [
        ...current,
        { id: newProductId, ...productData },
      ])
    }

    setInventoryModalOpen(false)
    setEditingProduct(null)
  }

  function adjustInventoryStock(productId, amount) {
    const product = inventoryProducts.find(
      (item) => item.id === productId
    )

    if (!product || !Number.isFinite(amount) || amount === 0) return

    const previousStock = Number(product.stock)
    const newStock = Math.max(0, previousStock + amount)
    const actualChange = newStock - previousStock

    if (actualChange === 0) return

    setInventoryProducts((current) =>
      current.map((item) =>
        item.id === productId
          ? { ...item, stock: newStock }
          : item
      )
    )

    recordStockMovement({
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      type: actualChange > 0 ? 'Stock In' : 'Stock Out',
      quantity: Math.abs(actualChange),
      previousStock,
      newStock,
      reason: 'Manual inventory adjustment',
    })
  }
  function deleteInventoryProduct(productId) {
    const confirmed = window.confirm('Are you sure you want to delete this product?')
    if (!confirmed) return

    setInventoryProducts((current) =>
      current.filter((product) => product.id !== productId)
    )
  }

  // Transactions and Sales Management - frontend demonstration data
  const [salesTransactions, setSalesTransactions] = useState([
    {
      id: 1, reference: 'HS-2026122', customer: 'Grace Wanjiku',
      date: '22 Dec 2026, 10:42 AM', method: 'M-Pesa',
      status: 'Completed', total: 12500,
      items: [
        { name: 'Wireless Mouse', quantity: 2, price: 1500 },
        { name: 'Office Keyboard', quantity: 2, price: 2200 },
        { name: 'Headphones', quantity: 1, price: 5100 },
      ],
    },
    {
      id: 2, reference: 'HS-2026121', customer: 'Brian Otieno',
      date: '22 Dec 2026, 10:18 AM', method: 'Cash',
      status: 'Completed', total: 8200,
      items: [
        { name: 'Laptop Stand', quantity: 1, price: 3500 },
        { name: 'Headphones', quantity: 1, price: 4700 },
      ],
    },
    {
      id: 3, reference: 'HS-2026120', customer: 'Mary Njeri',
      date: '22 Dec 2026, 09:55 AM', method: 'Card',
      status: 'Pending', total: 3450,
      items: [
        { name: 'Wireless Mouse', quantity: 1, price: 1500 },
        { name: 'Water Bottle', quantity: 2, price: 975 },
      ],
    },
    {
      id: 4, reference: 'HS-2026119', customer: 'David Mwangi',
      date: '21 Dec 2026, 04:32 PM', method: 'M-Pesa',
      status: 'Completed', total: 4800,
      items: [
        { name: 'Headphones', quantity: 1, price: 4800 },
      ],
    },
    {
      id: 5, reference: 'HS-2026118', customer: 'Faith Achieng',
      date: '21 Dec 2026, 02:15 PM', method: 'Bank transfer',
      status: 'Refunded', total: 2200,
      items: [
        { name: 'Office Keyboard', quantity: 1, price: 2200 },
      ],
    },
    {
      id: 6, reference: 'HS-2026117', customer: 'Peter Kamau',
      date: '20 Dec 2026, 11:08 AM', method: 'Cash',
      status: 'Completed', total: 1800,
      items: [
        { name: 'Desk Lamp', quantity: 1, price: 1800 },
      ],
    },
  ])

  const [transactionSearch, setTransactionSearch] = useState('')
  const [transactionStatus, setTransactionStatus] = useState('All')
  const [transactionMethod, setTransactionMethod] = useState('All')
  const [selectedTransaction, setSelectedTransaction] = useState(null)

  const filteredTransactions = salesTransactions.filter((transaction) => {
    const term = transactionSearch.toLowerCase()

    const matchesSearch =
      transaction.reference.toLowerCase().includes(term) ||
      transaction.customer.toLowerCase().includes(term) ||
      transaction.method.toLowerCase().includes(term)

    const matchesStatus =
      transactionStatus === 'All' ||
      transaction.status === transactionStatus

    const matchesMethod =
      transactionMethod === 'All' ||
      transaction.method === transactionMethod

    return matchesSearch && matchesStatus && matchesMethod
  })

  const completedTransactions = salesTransactions.filter(
    (transaction) => transaction.status === 'Completed'
  )
  const pendingTransactions = salesTransactions.filter(
    (transaction) => transaction.status === 'Pending'
  )
  const refundedTransactions = salesTransactions.filter(
    (transaction) => transaction.status === 'Refunded'
  )
  const transactionRevenue = completedTransactions.reduce(
    (sum, transaction) => sum + transaction.total,
    0
  )

  function updateTransactionStatus(transactionId, newStatus) {
    const updatedTransaction = salesTransactions.find(
      (transaction) => transaction.id === transactionId
    )

    if (!updatedTransaction) return

    if (
      newStatus === 'Refunded' &&
      !window.confirm('Simulate a refund for this transaction? No real money will be transferred.')
    ) {
      return
    }

    const updated = { ...updatedTransaction, status: newStatus }

    setSalesTransactions((current) =>
      current.map((transaction) =>
        transaction.id === transactionId ? updated : transaction
      )
    )

    setSelectedTransaction(updated)
  }
  // Customers Management - frontend demonstration data
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: 'Grace Wanjiku',
      email: 'grace@example.com',
      phone: '0712 000 001',
      location: 'Nairobi',
      company: 'Grace Enterprises',
      status: 'Active',
      totalSpent: 45200,
      orders: 18,
      lastPurchase: '22 Dec 2026',
      joined: '12 Mar 2026',
      purchases: [
        { reference: 'HS-2026122', date: '22 Dec 2026', amount: 12500 },
        { reference: 'HS-2026110', date: '18 Dec 2026', amount: 8200 },
        { reference: 'HS-2026102', date: '10 Dec 2026', amount: 5400 },
      ],
    },
    {
      id: 2,
      name: 'Brian Otieno',
      email: 'brian@example.com',
      phone: '0722 000 002',
      location: 'Kisumu',
      company: '',
      status: 'Active',
      totalSpent: 32800,
      orders: 12,
      lastPurchase: '22 Dec 2026',
      joined: '05 Apr 2026',
      purchases: [
        { reference: 'HS-2026121', date: '22 Dec 2026', amount: 8200 },
        { reference: 'HS-2026108', date: '15 Dec 2026', amount: 4600 },
      ],
    },
    {
      id: 3,
      name: 'Mary Njeri',
      email: 'mary@example.com',
      phone: '0733 000 003',
      location: 'Nakuru',
      company: '',
      status: 'Active',
      totalSpent: 18400,
      orders: 7,
      lastPurchase: '22 Dec 2026',
      joined: '02 Jun 2026',
      purchases: [
        { reference: 'HS-2026120', date: '22 Dec 2026', amount: 3450 },
        { reference: 'HS-2026095', date: '04 Dec 2026', amount: 2900 },
      ],
    },
    {
      id: 4,
      name: 'David Mwangi',
      email: 'david@example.com',
      phone: '0701 000 004',
      location: 'Thika',
      company: 'Mwangi Supplies',
      status: 'Active',
      totalSpent: 27600,
      orders: 9,
      lastPurchase: '21 Dec 2026',
      joined: '18 Jul 2026',
      purchases: [
        { reference: 'HS-2026119', date: '21 Dec 2026', amount: 4800 },
        { reference: 'HS-2026101', date: '09 Dec 2026', amount: 3200 },
      ],
    },
    {
      id: 5,
      name: 'Faith Achieng',
      email: 'faith@example.com',
      phone: '0744 000 005',
      location: 'Eldoret',
      company: '',
      status: 'Inactive',
      totalSpent: 12600,
      orders: 4,
      lastPurchase: '21 Nov 2026',
      joined: '11 Aug 2026',
      purchases: [
        { reference: 'HS-2026118', date: '21 Nov 2026', amount: 2200 },
      ],
    },
    {
      id: 6,
      name: 'Peter Kamau',
      email: 'peter@example.com',
      phone: '0755 000 006',
      location: 'Nairobi',
      company: 'Kamau Traders',
      status: 'Active',
      totalSpent: 9600,
      orders: 3,
      lastPurchase: '20 Dec 2026',
      joined: '22 Dec 2026',
      purchases: [
        { reference: 'HS-2026117', date: '20 Dec 2026', amount: 1800 },
      ],
    },
  ])

  const [customerSearch, setCustomerSearch] = useState('')
  const [customerStatus, setCustomerStatus] = useState('All')
  const [customerModalOpen, setCustomerModalOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState(null)
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [customerForm, setCustomerForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    company: '',
    status: 'Active',
  })

  const filteredCustomers = customers.filter((customer) => {
    const term = customerSearch.toLowerCase()

    const matchesSearch =
      customer.name.toLowerCase().includes(term) ||
      customer.email.toLowerCase().includes(term) ||
      customer.phone.toLowerCase().includes(term) ||
      customer.location.toLowerCase().includes(term)

    const matchesStatus =
      customerStatus === 'All' ||
      customer.status === customerStatus

    return matchesSearch && matchesStatus
  })

  const customerTotalSpent = customers.reduce(
    (sum, customer) => sum + customer.totalSpent,
    0
  )

  const newCustomersThisMonth = customers.filter(
    (customer) => customer.joined.includes('Dec 2026')
  ).length

  const returningCustomers = customers.filter(
    (customer) => customer.orders > 1
  ).length

  const returningCustomerRate = customers.length
    ? Math.round((returningCustomers / customers.length) * 100)
    : 0

  function openCustomerModal(customer = null) {
    setEditingCustomer(customer)

    setCustomerForm(customer ? {
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      location: customer.location,
      company: customer.company || '',
      status: customer.status,
    } : {
      name: '',
      email: '',
      phone: '',
      location: '',
      company: '',
      status: 'Active',
    })

    setCustomerModalOpen(true)
  }

  function saveCustomer(event) {
    event.preventDefault()

    const name = customerForm.name.trim()
    const email = customerForm.email.trim().toLowerCase()
    const phone = customerForm.phone.trim()

    if (!name || !email || !phone) {
      window.alert('Please enter the customer name, email and phone number.')
      return
    }

    const duplicate = customers.find((customer) =>
      customer.id !== editingCustomer?.id &&
      (
        customer.email.toLowerCase() === email ||
        customer.phone.replace(/\s/g, '') === phone.replace(/\s/g, '')
      )
    )

    if (duplicate) {
      window.alert('A customer with this email address or phone number already exists.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      window.alert('Please enter a valid email address.')
      return
    }

    if (editingCustomer) {
      const updatedCustomer = {
        ...editingCustomer,
        ...customerForm,
        name,
        email,
        phone,
      }

      setCustomers((current) =>
        current.map((customer) =>
          customer.id === editingCustomer.id ? updatedCustomer : customer
        )
      )

      setSelectedCustomer((current) =>
        current?.id === editingCustomer.id ? updatedCustomer : current
      )
    } else {
      const newCustomer = {
        id: Date.now(),
        ...customerForm,
        name,
        email,
        phone,
        totalSpent: 0,
        orders: 0,
        lastPurchase: 'No purchases yet',
        joined: '22 Dec 2026',
        purchases: [],
      }

      setCustomers((current) => [newCustomer, ...current])
    }

    setCustomerModalOpen(false)
    setEditingCustomer(null)
  }

  function deleteCustomer(customerId) {
    const customer = customers.find(
      (item) => item.id === customerId
    )

    if (!customer) return

    const confirmed = window.confirm(
      `Remove ${customer.name} from this demonstration customer directory?`
    )

    if (!confirmed) return

    setCustomers((current) =>
      current.filter((item) => item.id !== customerId)
    )

    setSelectedCustomer(null)
  }
  const products = inventoryProducts.filter((product) => product.isActive !== false)

  const formatMoney = (amount) =>
    new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 2,
    }).format(amount)

  const categories = ['All', ...new Set(products.map((product) => product.category))]

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory

    return matchesSearch && matchesCategory
  })

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  // Illustrative tax estimate. Actual tax rules will be configurable later.
  const tax = subtotal * 0.16
  const total = subtotal + tax
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  function addToCart(product) {
    const currentProduct = inventoryProducts.find(
      (item) => item.id === product.id
    )

    if (!currentProduct || currentProduct.isActive === false) {
      alert('This product is no longer available.')
      return
    }

    const availableStock = Number(currentProduct.stock)

    if (!Number.isInteger(availableStock) || availableStock <= 0) {
      alert(`${currentProduct.name} is out of stock.`)
      return
    }

    const existingItem = cart.find((item) => item.id === product.id)

    if (existingItem && existingItem.quantity >= availableStock) {
      alert(`Only ${availableStock} units of ${currentProduct.name} are available.`)
      return
    }

    setCompletedSale(null)

    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.id === currentProduct.id
      )

      if (existing) {
        return currentCart.map((item) =>
          item.id === currentProduct.id
            ? {
                ...item,
                stock: availableStock,
                quantity: item.quantity + 1,
              }
            : item
        )
      }

      return [
        ...currentCart,
        { ...currentProduct, stock: availableStock, quantity: 1 },
      ]
    })
  }

    function handleBarcodeScan(event) {
    if (event.key !== 'Enter') return

    event.preventDefault()

    const scannedBarcode = barcodeInput.trim()

    if (!scannedBarcode) return

    const matchedProduct = inventoryProducts.find(
      (product) =>
        product.isActive !== false &&
        String(product.barcode || '').trim().toLowerCase() ===
          scannedBarcode.toLowerCase()
    )

    if (!matchedProduct) {
      setBarcodeMessage(`No product found for barcode: ${scannedBarcode}`)
      setBarcodeInput('')
      return
    }

    const availableStock = Number(matchedProduct.stock)

    if (!Number.isInteger(availableStock) || availableStock <= 0) {
      setBarcodeMessage(`${matchedProduct.name} is out of stock.`)
      setBarcodeInput('')
      return
    }

    const existingItem = cart.find(
      (item) => item.id === matchedProduct.id
    )

    if (existingItem && existingItem.quantity >= availableStock) {
      setBarcodeMessage(`Only ${availableStock} units of ${matchedProduct.name} are available.`)
      setBarcodeInput('')
      return
    }

    addToCart(matchedProduct)
    setBarcodeMessage(`${matchedProduct.name} added to the cart.`)
    setBarcodeInput('')
  }
function updateQuantity(productId, change) {
    const currentProduct = inventoryProducts.find(
      (product) => product.id === productId
    )

    if (!currentProduct || currentProduct.isActive === false) {
      alert('This product is no longer available.')
      return
    }

    const availableStock = Number(currentProduct.stock)

    if (!Number.isInteger(availableStock) || availableStock <= 0) {
      alert(`${currentProduct.name} is out of stock.`)
      return
    }

    const currentItem = cart.find((item) => item.id === productId)

    if (
      change > 0 &&
      currentItem &&
      currentItem.quantity >= availableStock
    ) {
      alert(`Only ${availableStock} units of ${currentProduct.name} are available.`)
      return
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? {
              ...item,
              stock: availableStock,
              quantity: Math.max(
                1,
                Math.min(item.quantity + change, availableStock)
              ),
            }
          : item
      )
    )
  }

  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    )
  }

  function completeSale() {
    if (cart.length === 0) return

    const unavailableItem = cart.find((item) => {
      const currentProduct = inventoryProducts.find(
        (product) => product.id === item.id
      )

      return (
        !currentProduct ||
        currentProduct.isActive === false ||
        currentProduct.stock < item.quantity
      )
    })

    if (unavailableItem) {
      const currentProduct = inventoryProducts.find(
        (product) => product.id === unavailableItem.id
      )

      if (!currentProduct) {
        alert(`${unavailableItem.name} is no longer available in inventory.`)
      } else {
        alert(
          `Insufficient stock for ${unavailableItem.name}. Available: ${currentProduct.stock}. Requested: ${unavailableItem.quantity}.`
        )
      }

      return
    }

    const saleReference = `HS-${Date.now().toString().slice(-7)}`

    cart.forEach((item) => {
      const currentProduct = inventoryProducts.find(
        (product) => product.id === item.id
      )

      if (!currentProduct) return

      const previousStock = Number(currentProduct.stock)
      const newStock = previousStock - item.quantity

      recordStockMovement({
        productId: currentProduct.id,
        productName: currentProduct.name,
        sku: currentProduct.sku,
        type: 'Sale',
        quantity: item.quantity,
        previousStock,
        newStock,
        reason: 'Product sold through POS',
        reference: saleReference,
      })
    })

    setInventoryProducts((currentProducts) =>
      currentProducts.map((product) => {
        const soldItem = cart.find((item) => item.id === product.id)

        return soldItem
          ? { ...product, stock: product.stock - soldItem.quantity }
          : product
      })
    )

    setCompletedSale({
      reference: saleReference,
      total,
      subtotal,
      tax,
      paymentMethod,
      items: [...cart],
      date: new Date().toLocaleString(),
    })

    setCheckoutOpen(false)
    setCart([])
  }
  // Suppliers Management - frontend demonstration data
  const [suppliers, setSuppliers] = useState([
    {
      id: 1,
      name: 'Nairobi Electronics Distributors',
      contactPerson: 'James Kariuki',
      email: 'sales@nairobi-electronics.example',
      phone: '0711 200 100',
      location: 'Industrial Area, Nairobi',
      paymentTerms: 'Net 30',
      outstanding: 48500,
      status: 'Active',
      notes: 'Primary electronics distributor.',
    },
    {
      id: 2,
      name: 'Metro Office Supplies',
      contactPerson: 'Lucy Wambui',
      email: 'orders@metro-office.example',
      phone: '0722 310 200',
      location: 'Westlands, Nairobi',
      paymentTerms: 'Net 15',
      outstanding: 12500,
      status: 'Active',
      notes: 'Office stationery and accessories.',
    },
    {
      id: 3,
      name: 'Freshline General Suppliers',
      contactPerson: 'Peter Otieno',
      email: 'info@freshline.example',
      phone: '0733 420 300',
      location: 'Kisumu',
      paymentTerms: 'Cash on delivery',
      outstanding: 0,
      status: 'Active',
      notes: 'General merchandise supplier.',
    },
    {
      id: 4,
      name: 'Summit Wholesale Traders',
      contactPerson: 'Mary Njeri',
      email: 'summit@wholesale.example',
      phone: '0700 530 400',
      location: 'Nakuru',
      paymentTerms: 'Net 30',
      outstanding: 32000,
      status: 'Inactive',
      notes: 'Temporarily inactive supplier.',
    },
    {
      id: 5,
      name: 'Eastpoint Accessories',
      contactPerson: 'Brian Mwangi',
      email: 'hello@eastpoint.example',
      phone: '0744 640 500',
      location: 'Mombasa',
      paymentTerms: 'Net 7',
      outstanding: 7800,
      status: 'Active',
      notes: 'Accessories and small electronics.',
    },
  ])

  const [supplierSearch, setSupplierSearch] = useState('')
  const [supplierStatus, setSupplierStatus] = useState('All')
  const [supplierModalOpen, setSupplierModalOpen] = useState(false)
  const [editingSupplier, setEditingSupplier] = useState(null)
  const [selectedSupplier, setSelectedSupplier] = useState(null)
  // HESABU_PURCHASE_ORDER_STATE
  const [purchaseOrders, setPurchaseOrders] = useState([])
  const [purchaseOrderModalOpen, setPurchaseOrderModalOpen] = useState(false)
  const [purchaseOrderSearch, setPurchaseOrderSearch] = useState('')
  const [purchaseOrderStatus, setPurchaseOrderStatus] = useState('All')
  const [purchaseOrderDetails, setPurchaseOrderDetails] = useState(null)
  const [receivingOrder, setReceivingOrder] = useState(null)
  const [receivingQuantities, setReceivingQuantities] = useState({})
  const [purchaseOrderForm, setPurchaseOrderForm] = useState({
    supplierId: '',
    expectedDeliveryDate: '',
    notes: '',
    items: [
      { productId: '', quantity: '1', unitCost: '' },
    ],
  })
  // END HESABU_PURCHASE_ORDER_STATE
  const [supplierForm, setSupplierForm] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    location: '',
    paymentTerms: 'Net 30',
    outstanding: '0',
    status: 'Active',
    notes: '',
  })

  const filteredSuppliers = suppliers.filter((supplier) => {
    const term = supplierSearch.toLowerCase()

    const matchesSearch =
      supplier.name.toLowerCase().includes(term) ||
      supplier.contactPerson.toLowerCase().includes(term) ||
      supplier.email.toLowerCase().includes(term) ||
      supplier.phone.toLowerCase().includes(term)

    const matchesStatus =
      supplierStatus === 'All' || supplier.status === supplierStatus

    return matchesSearch && matchesStatus
  })

  const activeSuppliers = suppliers.filter(
    (supplier) => supplier.status === 'Active'
  ).length

  const totalOutstanding = suppliers.reduce(
    (total, supplier) => total + Number(supplier.outstanding || 0),
    0
  )

  function openSupplierModal(supplier = null) {
    setEditingSupplier(supplier)

    setSupplierForm(
      supplier
        ? {
            name: supplier.name,
            contactPerson: supplier.contactPerson,
            email: supplier.email,
            phone: supplier.phone,
            location: supplier.location,
            paymentTerms: supplier.paymentTerms,
            outstanding: String(supplier.outstanding),
            status: supplier.status,
            notes: supplier.notes,
          }
        : {
            name: '',
            contactPerson: '',
            email: '',
            phone: '',
            location: '',
            paymentTerms: 'Net 30',
            outstanding: '0',
            status: 'Active',
            notes: '',
          }
    )

    setSupplierModalOpen(true)
  }

  function saveSupplier(event) {
    event.preventDefault()

    const name = supplierForm.name.trim()
    const email = supplierForm.email.trim().toLowerCase()
    const phone = supplierForm.phone.trim()
    const outstanding = Number(supplierForm.outstanding)

    if (!name || !supplierForm.contactPerson.trim() || !phone) {
      alert('Please complete the supplier name, contact person and phone number.')
      return
    }

    if (!Number.isFinite(outstanding) || outstanding < 0) {
      alert('Please enter a valid non-negative outstanding balance.')
      return
    }

    const duplicate = suppliers.some(
      (supplier) =>
        supplier.id !== editingSupplier?.id &&
        (
          (email && supplier.email.toLowerCase() === email) ||
          supplier.phone.replace(/\s/g, '') === phone.replace(/\s/g, '')
        )
    )

    if (duplicate) {
      alert('A supplier with this email address or phone number already exists.')
      return
    }

    const supplierData = {
      ...supplierForm,
      name,
      email,
      phone,
      contactPerson: supplierForm.contactPerson.trim(),
      location: supplierForm.location.trim(),
      outstanding,
      notes: supplierForm.notes.trim(),
    }

    if (editingSupplier) {
      setSuppliers((current) =>
        current.map((supplier) =>
          supplier.id === editingSupplier.id
            ? { ...supplier, ...supplierData }
            : supplier
        )
      )
    } else {
      setSuppliers((current) => [
        ...current,
        { id: Date.now(), ...supplierData },
      ])
    }

    setSupplierModalOpen(false)
    setEditingSupplier(null)
  }

  function deleteSupplier(supplierId) {
    const confirmed = window.confirm(
      'Remove this supplier from the demonstration directory?'
    )

    if (!confirmed) return

    setSuppliers((current) =>
      current.filter((supplier) => supplier.id !== supplierId)
    )
    setSelectedSupplier(null)
  }
  // HESABU_PURCHASE_ORDER_LOGIC

  function openPurchaseOrderModal() {
    setPurchaseOrderForm({
      supplierId: '',
      expectedDeliveryDate: '',
      notes: '',
      items: [
        { productId: '', quantity: '1', unitCost: '' },
      ],
    })
    setPurchaseOrderModalOpen(true)
  }

  function savePurchaseOrder(event) {
    event.preventDefault()

    const supplier = suppliers.find(
      (item) =>
        item.id === Number(purchaseOrderForm.supplierId) &&
        item.status === 'Active'
    )

    if (!supplier) {
      alert('Please select an active supplier.')
      return
    }

    if (!purchaseOrderForm.items.length) {
      alert('Add at least one product to this purchase order.')
      return
    }

    const productIds = purchaseOrderForm.items.map(
      (item) => Number(item.productId)
    )

    if (productIds.some((id) => !id) || new Set(productIds).size !== productIds.length) {
      alert('Select a valid product for every line. Each product can only appear once.')
      return
    }

    const orderItems = []

    for (const item of purchaseOrderForm.items) {
      const product = inventoryProducts.find(
        (entry) => entry.id === Number(item.productId)
      )
      const quantity = Number(item.quantity)
      const unitCost = Number(item.unitCost)

      if (!product) {
        alert('One of the selected products could not be found.')
        return
      }

      if (!Number.isInteger(quantity) || quantity <= 0) {
        alert(`Enter a whole quantity greater than zero for ${product.name}.`)
        return
      }

      if (!Number.isFinite(unitCost) || unitCost < 0) {
        alert(`Enter a valid unit cost for ${product.name}.`)
        return
      }

      orderItems.push({
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        orderedQty: quantity,
        receivedQty: 0,
        unitCost,
        lineTotal: quantity * unitCost,
      })
    }

    const now = new Date()
    const datePart = now.toISOString().slice(0, 10).replaceAll('-', '')
    const reference = `PO-${datePart}-${String(Date.now()).slice(-6)}`

    const newOrder = {
      id: Date.now(),
      reference,
      supplierId: supplier.id,
      supplierName: supplier.name,
      expectedDeliveryDate: purchaseOrderForm.expectedDeliveryDate,
      notes: purchaseOrderForm.notes.trim(),
      items: orderItems,
      total: orderItems.reduce((sum, item) => sum + item.lineTotal, 0),
      status: 'Ordered',
      createdAt: now.toISOString(),
    }

    setPurchaseOrders((current) => [newOrder, ...current])
    setPurchaseOrderModalOpen(false)
    setPurchaseOrderForm({
      supplierId: '',
      expectedDeliveryDate: '',
      notes: '',
      items: [{ productId: '', quantity: '1', unitCost: '' }],
    })
  }

  function openReceivingModal(order) {
    if (
      order.status === 'Cancelled' ||
      order.status === 'Received'
    ) {
      return
    }

    const quantities = {}

    order.items.forEach((item) => {
      quantities[item.productId] = '0'
    })

    setReceivingQuantities(quantities)
    setReceivingOrder(order)
  }

  function receivePurchaseOrder(event) {
    event.preventDefault()

    if (!receivingOrder || receivingOrder.status === 'Cancelled') {
      alert('This purchase order cannot receive goods.')
      return
    }

    const receiptLines = []

    for (const item of receivingOrder.items) {
      const remainingQty = item.orderedQty - item.receivedQty
      const quantity = Number(receivingQuantities[item.productId] ?? 0)

      if (!Number.isInteger(quantity) || quantity < 0) {
        alert(`Enter a valid whole quantity for ${item.productName}.`)
        return
      }

      if (quantity > remainingQty) {
        alert(
          `You cannot receive more than ${remainingQty} outstanding units of ${item.productName}.`
        )
        return
      }

      if (quantity > 0) {
        const product = inventoryProducts.find(
          (entry) => entry.id === item.productId
        )

        if (!product) {
          alert(`${item.productName} no longer exists in inventory.`)
          return
        }

        receiptLines.push({
          item,
          product,
          quantity,
          previousStock: Number(product.stock),
          newStock: Number(product.stock) + quantity,
        })
      }
    }

    if (receiptLines.length === 0) {
      alert('Enter at least one quantity to receive.')
      return
    }

    const receiptReference = `${receivingOrder.reference}-R${Date.now().toString().slice(-5)}`

    const stockUpdates = new Map(
      receiptLines.map((line) => [
        line.product.id,
        line.newStock,
      ])
    )

    setInventoryProducts((current) =>
      current.map((product) =>
        stockUpdates.has(product.id)
          ? { ...product, stock: stockUpdates.get(product.id) }
          : product
      )
    )

    receiptLines.forEach((line) => {
      recordStockMovement({
        productId: line.product.id,
        productName: line.product.name,
        sku: line.product.sku,
        type: 'Purchase Receipt',
        quantity: line.quantity,
        previousStock: line.previousStock,
        newStock: line.newStock,
        reason: 'Goods received against purchase order',
        reference: receiptReference,
      })
    })

    const updatedItems = receivingOrder.items.map((item) => {
      const receivedLine = receiptLines.find(
        (line) => line.item.productId === item.productId
      )

      return receivedLine
        ? {
            ...item,
            receivedQty: item.receivedQty + receivedLine.quantity,
          }
        : item
    })

    const allReceived = updatedItems.every(
      (item) => item.receivedQty === item.orderedQty
    )

    const someReceived = updatedItems.some(
      (item) => item.receivedQty > 0
    )

    const updatedOrder = {
      ...receivingOrder,
      items: updatedItems,
      status: allReceived
        ? 'Received'
        : someReceived
          ? 'Partially Received'
          : 'Ordered',
      lastReceiptReference: receiptReference,
      updatedAt: new Date().toISOString(),
    }

    setPurchaseOrders((current) =>
      current.map((order) =>
        order.id === updatedOrder.id ? updatedOrder : order
      )
    )

    setPurchaseOrderDetails((current) =>
      current?.id === updatedOrder.id ? updatedOrder : current
    )

    setReceivingOrder(null)
    setReceivingQuantities({})
  }

  function cancelPurchaseOrder(order) {
    if (
      order.status === 'Cancelled' ||
      order.status === 'Received' ||
      order.items.some((item) => item.receivedQty > 0)
    ) {
      alert('An order cannot be cancelled after goods have been received.')
      return
    }

    const confirmed = window.confirm(
      `Cancel purchase order ${order.reference}?`
    )

    if (!confirmed) return

    const updatedOrder = {
      ...order,
      status: 'Cancelled',
      updatedAt: new Date().toISOString(),
    }

    setPurchaseOrders((current) =>
      current.map((item) =>
        item.id === order.id ? updatedOrder : item
      )
    )

    setPurchaseOrderDetails((current) =>
      current?.id === order.id ? updatedOrder : current
    )
  }

  // END HESABU_PURCHASE_ORDER_LOGIC
  // Expenses Management - frontend demonstration data
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      description: 'Office rent',
      category: 'Rent',
      amount: 45000,
      date: '2026-12-01',
      paymentMethod: 'Bank Transfer',
      payee: 'Property Management Ltd',
      notes: 'Monthly office rent.',
    },
    {
      id: 2,
      description: 'Electricity bill',
      category: 'Utilities',
      amount: 8500,
      date: '2026-12-05',
      paymentMethod: 'M-Pesa',
      payee: 'Kenya Power',
      notes: 'Monthly electricity payment.',
    },
    {
      id: 3,
      description: 'Internet subscription',
      category: 'Utilities',
      amount: 4500,
      date: '2026-12-08',
      paymentMethod: 'M-Pesa',
      payee: 'Internet Service Provider',
      notes: 'Business internet subscription.',
    },
    {
      id: 4,
      description: 'Delivery and transport',
      category: 'Transport',
      amount: 6200,
      date: '2026-12-12',
      paymentMethod: 'Cash',
      payee: 'Local transport services',
      notes: 'Product collection and deliveries.',
    },
    {
      id: 5,
      description: 'Office stationery',
      category: 'Supplies',
      amount: 3200,
      date: '2026-12-15',
      paymentMethod: 'Card',
      payee: 'Metro Office Supplies',
      notes: 'Paper, pens and printing materials.',
    },
  ])

  const expenseCategories = [
    'Rent',
    'Utilities',
    'Transport',
    'Salaries',
    'Marketing',
    'Supplies',
    'Maintenance',
    'Equipment',
    'Other',
  ]

  const [expenseSearch, setExpenseSearch] = useState('')
  const [expenseCategory, setExpenseCategory] = useState('All')
  const [expensePeriod, setExpensePeriod] = useState('All')
  const [expenseModalOpen, setExpenseModalOpen] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)
  const [selectedExpense, setSelectedExpense] = useState(null)

  const [expenseForm, setExpenseForm] = useState({
    description: '',
    category: 'Supplies',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    paymentMethod: 'M-Pesa',
    payee: '',
    notes: '',
  })

  function formatExpenseMoney(amount) {
    return `KES ${Number(amount || 0).toLocaleString('en-KE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`
  }

  const filteredExpenses = expenses.filter((expense) => {
    const term = expenseSearch.toLowerCase()

    const matchesSearch =
      expense.description.toLowerCase().includes(term) ||
      expense.category.toLowerCase().includes(term) ||
      expense.payee.toLowerCase().includes(term) ||
      expense.paymentMethod.toLowerCase().includes(term)

    const matchesCategory =
      expenseCategory === 'All' || expense.category === expenseCategory

    const expenseDate = new Date(`${expense.date}T00:00:00`)
    const today = new Date()
    const matchesPeriod =
      expensePeriod === 'All' ||
      (
        expensePeriod === 'This month' &&
        expenseDate.getMonth() === today.getMonth() &&
        expenseDate.getFullYear() === today.getFullYear()
      )

    return matchesSearch && matchesCategory && matchesPeriod
  })

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  )

  const currentMonthExpenses = expenses
    .filter((expense) => {
      const expenseDate = new Date(`${expense.date}T00:00:00`)
      const today = new Date()

      return (
        expenseDate.getMonth() === today.getMonth() &&
        expenseDate.getFullYear() === today.getFullYear()
      )
    })
    .reduce((sum, expense) => sum + Number(expense.amount || 0), 0)

  const averageExpense = expenses.length
    ? totalExpenses / expenses.length
    : 0

  function openExpenseModal(expense = null) {
    setEditingExpense(expense)

    setExpenseForm(
      expense
        ? {
            description: expense.description,
            category: expense.category,
            amount: String(expense.amount),
            date: expense.date,
            paymentMethod: expense.paymentMethod,
            payee: expense.payee,
            notes: expense.notes,
          }
        : {
            description: '',
            category: 'Supplies',
            amount: '',
            date: new Date().toISOString().slice(0, 10),
            paymentMethod: 'M-Pesa',
            payee: '',
            notes: '',
          }
    )

    setExpenseModalOpen(true)
  }

  function saveExpense(event) {
    event.preventDefault()

    const description = expenseForm.description.trim()
    const amount = Number(expenseForm.amount)

    if (!description || !expenseForm.date) {
      alert('Please provide an expense description and date.')
      return
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      alert('Please enter a valid expense amount greater than zero.')
      return
    }

    const expenseData = {
      ...expenseForm,
      description,
      amount,
      payee: expenseForm.payee.trim(),
      notes: expenseForm.notes.trim(),
    }

    if (editingExpense) {
      setExpenses((current) =>
        current.map((expense) =>
          expense.id === editingExpense.id
            ? { ...expense, ...expenseData }
            : expense
        )
      )
    } else {
      setExpenses((current) => [
        { id: Date.now(), ...expenseData },
        ...current,
      ])
    }

    setExpenseModalOpen(false)
    setEditingExpense(null)
  }

  function deleteExpense(expenseId) {
    const confirmed = window.confirm(
      'Delete this expense record? This action cannot be undone.'
    )

    if (!confirmed) return

    setExpenses((current) =>
      current.filter((expense) => expense.id !== expenseId)
    )

    setSelectedExpense(null)
  }
  // Reports and Analytics - calculated from existing demonstration records.
  const reportNow = new Date()

  function parseReportDate(value) {
    return new Date(value)
  }

  function isWithinReportPeriod(dateValue) {
    const date = parseReportDate(dateValue)

    if (Number.isNaN(date.getTime())) return false
    if (reportPeriod === 'All time') return true

    if (reportPeriod === 'This year') {
      return date.getFullYear() === reportNow.getFullYear()
    }

    if (reportPeriod === 'This month') {
      return (
        date.getFullYear() === reportNow.getFullYear() &&
        date.getMonth() === reportNow.getMonth()
      )
    }

    const startOfWeek = new Date(reportNow)
    startOfWeek.setHours(0, 0, 0, 0)
    startOfWeek.setDate(
      reportNow.getDate() - ((reportNow.getDay() + 6) % 7)
    )

    return date >= startOfWeek && date <= reportNow
  }

  const reportTransactions = transactions
    .map((transaction) => ({
      ...transaction,
      numericAmount: Number(
        transaction.amount.replace(/[^\d.]/g, '')
      ),
    }))
    .filter((transaction) => isWithinReportPeriod(transaction.date))

  const completedReportTransactions = reportTransactions.filter(
    (transaction) => transaction.status === 'Completed'
  )

  const reportExpenses = expenses.filter(
    (expense) => isWithinReportPeriod(expense.date)
  )

  const reportRevenue = completedReportTransactions.reduce(
    (sum, transaction) => sum + transaction.numericAmount,
    0
  )

  const reportExpenseTotal = reportExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  )

  const reportProfit = reportRevenue - reportExpenseTotal

  const reportAverageSale = completedReportTransactions.length
    ? reportRevenue / completedReportTransactions.length
    : 0

  const reportExpenseCategories = Object.entries(
    reportExpenses.reduce((totals, expense) => {
      const category = expense.category || 'Other'
      totals[category] = (totals[category] || 0) + Number(expense.amount || 0)
      return totals
    }, {})
  )
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)

  const reportMaximumExpense = Math.max(
    ...reportExpenseCategories.map((item) => item.amount),
    1
  )

  function formatReportMoney(amount) {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  function exportReportsCsv() {
    const rows = [
      ['HESABU POS - BUSINESS REPORT'],
      ['Reporting period', reportPeriod],
      [],
      ['Metric', 'Amount'],
      ['Completed sales revenue', reportRevenue],
      ['Recorded expenses', reportExpenseTotal],
      ['Estimated operating result', reportProfit],
      ['Completed transactions', completedReportTransactions.length],
      ['Average sale', Math.round(reportAverageSale)],
      [],
      ['Expense category', 'Amount'],
      ...reportExpenseCategories.map((item) => [
        item.category,
        item.amount,
      ]),
      [],
      ['Transaction reference', 'Customer', 'Date', 'Amount', 'Status'],
      ...reportTransactions.map((transaction) => [
        transaction.id,
        transaction.customer,
        transaction.date,
        transaction.numericAmount,
        transaction.status,
      ]),
    ]

    const csv = rows
      .map((row) =>
        row.map((cell) => {
          const value = String(cell ?? '').replace(/"/g, '""')
          return `"${value}"`
        }).join(',')
      )
      .join('\r\n')

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `hesabu-report-${reportPeriod.toLowerCase().replace(/\s+/g, '-')}.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }
  useEffect(() => {
    if (!autoExport) {
      autoExportHandled.current = false
      return
    }

    if (page === 'Reports' && !autoExportHandled.current) {
      autoExportHandled.current = true
      exportReportsCsv()
      onExportComplete?.()
    }
  }, [autoExport, page])

  const modules = {
    Inventory: {
      subtitle: 'Monitor products, stock levels and inventory activity.',
      stats: ['Total products', 'Low stock items', 'Inventory value'],
      values: ['248', '12', 'KES 1,450,000'],
      columns: ['PRODUCT', 'SKU', 'CATEGORY', 'STOCK'],
      rows: [
        ['Wireless Mouse', 'HES-001', 'Electronics', '24'],
        ['Office Keyboard', 'HES-002', 'Electronics', '18'],
        ['Water Bottle', 'HES-003', 'Accessories', '42'],
      ],
    },
    Transactions: {
      subtitle: 'Review sales, payments and transaction records.',
      stats: ['Total transactions', 'Completed', 'Pending'],
      values: ['1,284', '1,260', '24'],
      columns: ['REFERENCE', 'CUSTOMER', 'DATE', 'AMOUNT', 'STATUS'],
      rows: [
        ['HS-2048', 'Grace Wanjiku', '22 Dec 2026', 'KES 12,500', 'Completed'],
        ['HS-2047', 'Brian Otieno', '22 Dec 2026', 'KES 8,200', 'Completed'],
        ['HS-2046', 'Mary Njeri', '22 Dec 2026', 'KES 3,450', 'Pending'],
      ],
    },
    Customers: {
      subtitle: 'Manage customer profiles and relationships.',
      stats: ['Total customers', 'New this month', 'Returning customers'],
      values: ['856', '64', '72%'],
      columns: ['CUSTOMER', 'EMAIL', 'PHONE', 'TOTAL SPENT'],
      rows: [
        ['Grace Wanjiku', 'grace@example.com', '0712 000 001', 'KES 45,200'],
        ['Brian Otieno', 'brian@example.com', '0722 000 002', 'KES 32,800'],
        ['Mary Njeri', 'mary@example.com', '0733 000 003', 'KES 18,400'],
      ],
    },
    Reports: {
      subtitle: 'Analyse revenue, sales performance and business activity.',
      stats: ['Total revenue', 'Total transactions', 'Average order value'],
      values: ['KES 248,650', '1,284', 'KES 1,940'],
      columns: ['REPORT', 'PERIOD', 'GENERATED', 'ACTION'],
      rows: [
        ['Sales summary', 'This week', '22 Dec 2026', 'View report'],
        ['Inventory report', 'This month', '22 Dec 2026', 'View report'],
        ['Payment report', 'This month', '22 Dec 2026', 'View report'],
      ],
    },
    Settings: {
      subtitle: 'Configure your business workspace and preferences.',
      stats: ['Business profile', 'Team members', 'Active branches'],
      values: ['Configured', '4 members', '1 branch'],
      columns: ['SETTING', 'DESCRIPTION', 'STATUS'],
      rows: [
        ['Business information', 'Manage business details', 'Available'],
        ['Team and permissions', 'Manage staff access', 'Available'],
        ['Payment preferences', 'Configure payment methods', 'Available'],
      ],
    },
  }

  if (page === 'Point of Sale') {
    return (
      <section className="module-page">
        <div className="module-toolbar">
          <div>
            <h2>Start a new sale</h2>
            <p>Select products and add them to the current transaction.</p>
          </div>
          <span className="pos-demo-label">DEMO ENVIRONMENT</span>
        </div>

        <div className="pos-layout">
          <div className="panel pos-products">
            <div className="module-section-heading">
              <div>
                <h3>Product catalogue</h3>
                <p>{filteredProducts.length} products available</p>
              </div>
            </div>

            <div className="pos-barcode-section">
              <label htmlFor="pos-barcode-input">
                <span>Scan product barcode</span>
                <span className="pos-barcode-hint">Scan or type a barcode, then press Enter</span>
              </label>

              <input
                id="pos-barcode-input"
                className="module-search pos-search pos-barcode-input"
                type="text"
                placeholder="Scan barcode here..."
                value={barcodeInput}
                autoFocus
                onChange={(event) => {
                  setBarcodeInput(event.target.value)
                  setBarcodeMessage('')
                }}
                onKeyDown={handleBarcodeScan}
              />

              {barcodeMessage && (
                <p className="pos-barcode-message" role="status">
                  {barcodeMessage}
                </p>
              )}
            </div>

            <input
              className="module-search pos-search"
              type="search"
              placeholder="Search by product name or SKU..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <div className="pos-categories">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`pos-category ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="pos-product-grid">
              {filteredProducts.map((product) => (
                <button
                  type="button"
                  className="pos-product-card"
                  key={product.id}
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                >
                  <div className="pos-product-icon">
                    {product.imageData ? (
                      <img
                        src={product.imageData}
                        alt={product.name}
                      />
                    ) : (
                      <Package size={25} />
                    )}
                  </div>
                  <strong>{product.name}</strong>
                  <b>{formatMoney(product.price)}</b>
                  <span>{product.stock} in stock | {product.sku}</span>
                  <span className="pos-add-label">
                    <Plus size={13} /> Add to sale
                  </span>
                </button>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="pos-no-results">
                No products match your search.
              </div>
            )}
          </div>

          <div className="panel pos-cart">
            <div className="module-section-heading">
              <div>
                <h3>Current sale</h3>
                <p>{itemCount} items in your cart</p>
              </div>
              {cart.length > 0 && (
                <button
                  className="pos-clear-button"
                  onClick={() => setCart([])}
                >
                  Clear all
                </button>
              )}
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingCart size={30} />
                <strong>No items added</strong>
                <span>Select a product to begin a sale.</span>
              </div>
            ) : (
              <div className="pos-cart-items">
                {cart.map((item) => (
                  <div className="pos-cart-item" key={item.id}>
                    <div className="pos-cart-item-info">
                      <strong>{item.name}</strong>
                      <span>{formatMoney(item.price)} each</span>
                    </div>

                    <div className="pos-quantity-controls">
                      <button
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        aria-label={`Increase ${item.name} quantity`}
                        disabled={item.quantity >= (inventoryProducts.find((product) => product.id === item.id)?.stock ?? 0)}
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>

                    <strong className="pos-line-total">
                      {formatMoney(item.price * item.quantity)}
                    </strong>

                    <button
                      className="pos-remove-button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(item.id)}
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="pos-summary">
              <div className="cart-total">
                <span>Subtotal</span>
                <strong>{formatMoney(subtotal)}</strong>
              </div>
              <div className="cart-total">
                <span>Tax estimate (16%)</span>
                <strong>{formatMoney(tax)}</strong>
              </div>
              <div className="cart-grand-total">
                <span>Total due</span>
                <strong>{formatMoney(total)}</strong>
              </div>
            </div>

            <button
              className="button-primary checkout-button"
              disabled={cart.length === 0}
              onClick={() => setCheckoutOpen(true)}
            >
              Proceed to payment <ArrowRight size={16} />
            </button>

            <p className="module-note">
              Demonstration checkout only. No real payment will be processed.
              Tax settings will be configurable in a later stage.
            </p>
          </div>
        </div>

        {checkoutOpen && (
          <div className="pos-modal-backdrop">
            <div className="pos-modal">
              <div className="pos-modal-header">
                <div>
                  <h2>Complete checkout</h2>
                  <p>Choose how the customer will pay.</p>
                </div>
                <button
                  className="pos-modal-close"
                  onClick={() => setCheckoutOpen(false)}
                  aria-label="Close checkout"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="pos-payment-total">
                <span>Amount due</span>
                <strong>{formatMoney(total)}</strong>
              </div>

              <h3 className="pos-payment-heading">Payment method</h3>

              <div className="pos-payment-options">
                {['M-Pesa', 'Cash', 'Card', 'Bank transfer'].map((method) => (
                  <button
                    key={method}
                    className={`pos-payment-option ${paymentMethod === method ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod(method)}
                  >
                    <span>{method}</span>
                    <span>{paymentMethod === method ? 'Selected' : 'Select'}</span>
                  </button>
                ))}
              </div>

              <p className="module-note">
                This is a simulated payment selection. No money will be
                collected or transferred.
              </p>

              <button
                className="button-primary checkout-button"
                onClick={completeSale}
              >
                Confirm demo sale
              </button>
            </div>
          </div>
        )}

        {completedSale && (
          <div className="pos-modal-backdrop">
            <div className="pos-modal pos-receipt">
              <div className="pos-success-icon">OK</div>
              <h2>Sale completed!</h2>
              <p className="pos-success-message">
                Your demonstration transaction has been recorded on this screen.
              </p>

              <div className="pos-receipt-details">
                <div><span>Reference</span><strong>{completedSale.reference}</strong></div>
                <div><span>Date</span><strong>{completedSale.date}</strong></div>
                <div><span>Payment method</span><strong>{completedSale.paymentMethod}</strong></div>
                <div><span>Subtotal</span><strong>{formatMoney(completedSale.subtotal)}</strong></div>
                <div><span>Tax estimate</span><strong>{formatMoney(completedSale.tax)}</strong></div>
                <div className="pos-receipt-total"><span>Total paid</span><strong>{formatMoney(completedSale.total)}</strong></div>
              </div>

              <div className="pos-receipt-products">
                {completedSale.items.map((item) => (
                  <div key={item.id}>
                    <span>{item.name} | Qty: {item.quantity}</span>
                    <strong>{formatMoney(item.price * item.quantity)}</strong>
                  </div>
                ))}
              </div>

              <p className="module-note">
                DEMONSTRATION RECEIPT | NOT A REAL PAYMENT CONFIRMATION.
              </p>

              <button
                className="button-primary checkout-button"
                onClick={() => setCompletedSale(null)}
              >
                Start new sale
              </button>
            </div>
          </div>
        )}
      </section>
    )
  }

  if (page === 'Customers') {
    return (
      <section className="module-page">
        <div className="module-toolbar">
          <div>
            <h2>Customers Management</h2>
            <p>Manage customer profiles, relationships and purchase activity.</p>
          </div>

          <button
            className="button-primary"
            onClick={() => openCustomerModal()}
          >
            <Plus size={15} />
            Add customer
          </button>
        </div>

        <div className="module-stats">
          <div className="metric-card">
            <div className="metric-top"><span>Total customers</span></div>
            <div className="metric-value">{customers.length}</div>
            <p className="customer-stat-note">Registered customer profiles</p>
          </div>

          <div className="metric-card">
            <div className="metric-top"><span>New this month</span></div>
            <div className="metric-value">{newCustomersThisMonth}</div>
            <p className="customer-stat-note">Joined in December 2026</p>
          </div>

          <div className="metric-card">
            <div className="metric-top"><span>Returning customers</span></div>
            <div className="metric-value">{returningCustomerRate}%</div>
            <p className="customer-stat-note">
              {returningCustomers} customers with multiple orders
            </p>
          </div>

          <div className="metric-card">
            <div className="metric-top"><span>Customer lifetime spend</span></div>
            <div className="metric-value customer-spend">
              {formatMoney(customerTotalSpent)}
            </div>
            <p className="customer-stat-note">Combined recorded customer spend</p>
          </div>
        </div>

        <div className="panel module-table-panel customer-panel">
          <div className="module-section-heading customer-heading">
            <div>
              <h3>Customer directory</h3>
              <p>
                Showing {filteredCustomers.length} of {customers.length} customers
              </p>
            </div>

            <input
              className="module-search customer-search"
              type="search"
              placeholder="Search name, email or phone..."
              value={customerSearch}
              onChange={(event) => setCustomerSearch(event.target.value)}
            />
          </div>

          <div className="customer-filters">
            <div className="customer-filter-tabs">
              {['All', 'Active', 'Inactive'].map((status) => (
                <button
                  key={status}
                  className={customerStatus === status ? 'active' : ''}
                  onClick={() => setCustomerStatus(status)}
                >
                  {status}
                  {status === 'All' && (
                    <span>{customers.length}</span>
                  )}
                  {status === 'Active' && (
                    <span>{customers.filter((item) => item.status === 'Active').length}</span>
                  )}
                  {status === 'Inactive' && (
                    <span>{customers.filter((item) => item.status === 'Inactive').length}</span>
                  )}
                </button>
              ))}
            </div>

            <button
              className="customer-reset"
              onClick={() => {
                setCustomerSearch('')
                setCustomerStatus('All')
              }}
            >
              Reset filters
            </button>
          </div>

          <div className="table-wrapper">
            <table className="customer-table">
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>CONTACT</th>
                  <th>LOCATION</th>
                  <th>ORDERS</th>
                  <th>TOTAL SPENT</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-identity">
                        <div className="customer-avatar">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{customer.name}</strong>
                          {customer.company && <span>{customer.company}</span>}
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="customer-contact">
                        <span>{customer.email}</span>
                        <span>{customer.phone}</span>
                      </div>
                    </td>

                    <td>{customer.location || '—'}</td>
                    <td>{customer.orders}</td>

                    <td>
                      <strong className="customer-spent">
                        {formatMoney(customer.totalSpent)}
                      </strong>
                    </td>

                    <td>
                      <span className={`customer-status ${customer.status.toLowerCase()}`}>
                        {customer.status}
                      </span>
                    </td>

                    <td>
                      <div className="customer-actions">
                        <button onClick={() => setSelectedCustomer(customer)}>
                          View
                        </button>
                        <button onClick={() => openCustomerModal(customer)}>
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredCustomers.length === 0 && (
              <div className="customer-empty">
                <Users size={28} />
                <strong>No customers found</strong>
                <span>Try a different search or add a new customer.</span>
              </div>
            )}
          </div>
        </div>

        <p className="module-note">
          Demonstration data only. Customer profiles are stored temporarily
          in frontend memory and will reset when the page is refreshed.
        </p>

        {customerModalOpen && (
          <div className="pos-modal-backdrop">
            <div className="pos-modal customer-modal">
              <div className="pos-modal-header">
                <div>
                  <h2>{editingCustomer ? 'Edit customer' : 'Add customer'}</h2>
                  <p>
                    {editingCustomer
                      ? 'Update this customer profile.'
                      : 'Create a new customer profile.'}
                  </p>
                </div>

                <button
                  className="pos-modal-close"
                  onClick={() => setCustomerModalOpen(false)}
                  aria-label="Close customer form"
                >
                  <X size={20} />
                </button>
              </div>

              <form className="customer-form" onSubmit={saveCustomer}>
                <label>
                  Customer name *
                  <input
                    type="text"
                    value={customerForm.name}
                    onChange={(event) =>
                      setCustomerForm({ ...customerForm, name: event.target.value })
                    }
                    placeholder="e.g. Jane Wanjiku"
                    required
                  />
                </label>

                <label>
                  Email address *
                  <input
                    type="email"
                    value={customerForm.email}
                    onChange={(event) =>
                      setCustomerForm({ ...customerForm, email: event.target.value })
                    }
                    placeholder="jane@example.com"
                    required
                  />
                </label>

                <label>
                  Phone number *
                  <input
                    type="tel"
                    value={customerForm.phone}
                    onChange={(event) =>
                      setCustomerForm({ ...customerForm, phone: event.target.value })
                    }
                    placeholder="07XX XXX XXX"
                    required
                  />
                </label>

                <div className="customer-form-row">
                  <label>
                    Location
                    <input
                      type="text"
                      value={customerForm.location}
                      onChange={(event) =>
                        setCustomerForm({ ...customerForm, location: event.target.value })
                      }
                      placeholder="e.g. Nairobi"
                    />
                  </label>

                  <label>
                    Company
                    <input
                      type="text"
                      value={customerForm.company}
                      onChange={(event) =>
                        setCustomerForm({ ...customerForm, company: event.target.value })
                      }
                      placeholder="Optional"
                    />
                  </label>
                </div>

                <label>
                  Customer status
                  <select
                    value={customerForm.status}
                    onChange={(event) =>
                      setCustomerForm({ ...customerForm, status: event.target.value })
                    }
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </label>

                <div className="customer-form-actions">
                  <button
                    type="button"
                    className="customer-cancel-button"
                    onClick={() => setCustomerModalOpen(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="button-primary">
                    {editingCustomer ? 'Save changes' : 'Create customer'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {selectedCustomer && (
          <div className="pos-modal-backdrop">
            <div className="pos-modal customer-detail-modal">
              <div className="pos-modal-header">
                <div>
                  <h2>Customer profile</h2>
                  <p>Customer information and purchase activity.</p>
                </div>

                <button
                  className="pos-modal-close"
                  onClick={() => setSelectedCustomer(null)}
                  aria-label="Close customer profile"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="customer-profile-heading">
                <div className="customer-profile-avatar">
                  {selectedCustomer.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3>{selectedCustomer.name}</h3>
                  <span className={`customer-status ${selectedCustomer.status.toLowerCase()}`}>
                    {selectedCustomer.status}
                  </span>
                </div>
              </div>

              <div className="customer-profile-grid">
                <div>
                  <span>Email address</span>
                  <strong>{selectedCustomer.email}</strong>
                </div>
                <div>
                  <span>Phone number</span>
                  <strong>{selectedCustomer.phone}</strong>
                </div>
                <div>
                  <span>Location</span>
                  <strong>{selectedCustomer.location || 'Not provided'}</strong>
                </div>
                <div>
                  <span>Company</span>
                  <strong>{selectedCustomer.company || 'Not provided'}</strong>
                </div>
                <div>
                  <span>Customer since</span>
                  <strong>{selectedCustomer.joined}</strong>
                </div>
                <div>
                  <span>Last purchase</span>
                  <strong>{selectedCustomer.lastPurchase}</strong>
                </div>
              </div>

              <div className="customer-profile-stats">
                <div>
                  <span>Total orders</span>
                  <strong>{selectedCustomer.orders}</strong>
                </div>
                <div>
                  <span>Total spent</span>
                  <strong>{formatMoney(selectedCustomer.totalSpent)}</strong>
                </div>
              </div>

              <div className="customer-history-heading">
                <h3>Recent purchase history</h3>
                <span>{selectedCustomer.purchases.length} records</span>
              </div>

              {selectedCustomer.purchases.length > 0 ? (
                <div className="customer-history-list">
                  {selectedCustomer.purchases.map((purchase) => (
                    <div key={purchase.reference}>
                      <div>
                        <strong>{purchase.reference}</strong>
                        <span>{purchase.date}</span>
                      </div>
                      <strong>{formatMoney(purchase.amount)}</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="customer-no-history">
                  This customer has no recorded purchases yet.
                </div>
              )}

              <div className="customer-profile-actions">
                <button
                  className="customer-delete-button"
                  onClick={() => deleteCustomer(selectedCustomer.id)}
                >
                  Remove customer
                </button>

                <button
                  className="button-primary"
                  onClick={() => {
                    const customerToEdit = selectedCustomer
                    setSelectedCustomer(null)
                    openCustomerModal(customerToEdit)
                  }}
                >
                  Edit profile
                </button>
              </div>

              <p className="module-note">
                Removing a customer only removes the demonstration profile.
                It does not delete transaction records.
              </p>
            </div>
          </div>
        )}
      </section>
    )
  }
  if (page === 'Suppliers') {
    return (
      <section className="module-page">
        <div className="module-toolbar">
          <div>
            <h2>Supplier Management</h2>
            <p>Manage supplier relationships, contact details and outstanding balances.</p>
          </div>

          <button
            className="button-primary"
            onClick={() => openSupplierModal()}
          >
            <Plus size={15} />
            Add supplier
          </button>
        </div>

        <div className="module-stats">
          <div className="metric-card">
            <div className="metric-top"><span>Total suppliers</span></div>
            <div className="metric-value">{suppliers.length}</div>
            <p className="supplier-stat-note">Registered supplier records</p>
          </div>

          <div className="metric-card">
            <div className="metric-top"><span>Active suppliers</span></div>
            <div className="metric-value">{activeSuppliers}</div>
            <p className="supplier-stat-note">Available for procurement</p>
          </div>

          <div className="metric-card">
            <div className="metric-top"><span>Outstanding balances</span></div>
            <div className="metric-value supplier-balance">
              {formatMoney(totalOutstanding)}
            </div>
            <p className="supplier-stat-note">Recorded supplier payables</p>
          </div>

          <div className="metric-card">
            <div className="metric-top"><span>Inactive suppliers</span></div>
            <div className="metric-value">
              {suppliers.length - activeSuppliers}
            </div>
            <p className="supplier-stat-note">Not currently available</p>
          </div>
        </div>

        <div className="panel supplier-panel">
          <div className="supplier-panel-heading">
            <div>
              <h3>Supplier directory</h3>
              <p>{filteredSuppliers.length} supplier records found</p>
            </div>

            <input
              className="module-search supplier-search"
              type="search"
              placeholder="Search suppliers, contacts or phone..."
              value={supplierSearch}
              onChange={(event) => setSupplierSearch(event.target.value)}
            />
          </div>

          <div className="supplier-filter-tabs">
            {['All', 'Active', 'Inactive'].map((status) => (
              <button
                key={status}
                className={supplierStatus === status ? 'active' : ''}
                onClick={() => setSupplierStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="table-container">
            <table className="data-table supplier-table">
              <thead>
                <tr>
                  <th>SUPPLIER</th>
                  <th>CONTACT PERSON</th>
                  <th>PHONE / EMAIL</th>
                  <th>PAYMENT TERMS</th>
                  <th>OUTSTANDING</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredSuppliers.map((supplier) => (
                  <tr key={supplier.id}>
                    <td>
                      <button
                        className="supplier-name-button"
                        onClick={() => setSelectedSupplier(supplier)}
                      >
                        {supplier.name}
                      </button>
                      <span className="supplier-location">{supplier.location || 'Location not set'}</span>
                    </td>
                    <td>{supplier.contactPerson}</td>
                    <td>
                      <div className="supplier-contact-cell">
                        <span>{supplier.phone}</span>
                        <span>{supplier.email || 'No email provided'}</span>
                      </div>
                    </td>
                    <td>{supplier.paymentTerms}</td>
                    <td className="supplier-balance-cell">
                      {formatMoney(supplier.outstanding)}
                    </td>
                    <td>
                      <span className={`supplier-status ${supplier.status.toLowerCase()}`}>
                        {supplier.status}
                      </span>
                    </td>
                    <td>
                      <div className="supplier-actions">
                        <button onClick={() => setSelectedSupplier(supplier)}>
                          View
                        </button>
                        <button onClick={() => openSupplierModal(supplier)}>
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredSuppliers.length === 0 && (
              <div className="supplier-empty">
                <Truck size={28} />
                <strong>No suppliers found</strong>
                <span>Try another search or add a new supplier.</span>
              </div>
            )}
          </div>
        </div>

        {/* HESABU PURCHASE ORDERS PANEL */}
        <div className="panel purchase-order-panel">
          <div className="supplier-panel-heading">
            <div>
              <h3>Purchase Orders</h3>
              <p>{purchaseOrders.length} purchase orders recorded</p>
            </div>

            <button
              className="button-primary"
              onClick={() => openPurchaseOrderModal()}
            >
              <Plus size={15} />
              Create purchase order
            </button>
          </div>

          <div className="purchase-order-toolbar">
            <input
              className="module-search"
              type="search"
              placeholder="Search order reference or supplier..."
              value={purchaseOrderSearch}
              onChange={(event) =>
                setPurchaseOrderSearch(event.target.value)
              }
            />

            <select
              value={purchaseOrderStatus}
              onChange={(event) =>
                setPurchaseOrderStatus(event.target.value)
              }
              aria-label="Filter purchase orders by status"
            >
              <option value="All">All statuses</option>
              <option value="Ordered">Ordered</option>
              <option value="Partially Received">Partially received</option>
              <option value="Received">Received</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="table-container">
            <table className="data-table purchase-order-table">
              <thead>
                <tr>
                  <th>ORDER REFERENCE</th>
                  <th>SUPPLIER</th>
                  <th>ORDER DATE</th>
                  <th>EXPECTED DELIVERY</th>
                  <th>ITEMS</th>
                  <th>TOTAL</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {purchaseOrders
                  .filter((order) => {
                    const search = purchaseOrderSearch.toLowerCase().trim()

                    const matchesSearch =
                      order.reference.toLowerCase().includes(search) ||
                      order.supplierName.toLowerCase().includes(search)

                    const matchesStatus =
                      purchaseOrderStatus === 'All' ||
                      order.status === purchaseOrderStatus

                    return matchesSearch && matchesStatus
                  })
                  .map((order) => (
                    <tr key={order.id}>
                      <td>
                        <strong>{order.reference}</strong>
                      </td>

                      <td>{order.supplierName}</td>

                      <td>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>

                      <td>
                        {order.expectedDeliveryDate
                          ? new Date(`${order.expectedDeliveryDate}T00:00:00`).toLocaleDateString()
                          : 'Not specified'}
                      </td>

                      <td>{order.items.length}</td>

                      <td>{formatMoney(order.total)}</td>

                      <td>
                        <span className={`purchase-order-status ${order.status.toLowerCase().replaceAll(' ', '-')}`}>
                          {order.status}
                        </span>
                      </td>

                      <td>
                        <div className="supplier-actions">
                          <button
                            onClick={() => setPurchaseOrderDetails(order)}
                          >
                            View
                          </button>

                          {order.status !== 'Received' &&
                            order.status !== 'Cancelled' && (
                              <button
                                onClick={() => openReceivingModal(order)}
                              >
                                Receive
                              </button>
                            )}

                          {order.status === 'Ordered' && (
                            <button
                              onClick={() => cancelPurchaseOrder(order)}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>

            {purchaseOrders.filter((order) => {
              const search = purchaseOrderSearch.toLowerCase().trim()

              return (
                (order.reference.toLowerCase().includes(search) ||
                  order.supplierName.toLowerCase().includes(search)) &&
                (purchaseOrderStatus === 'All' ||
                  order.status === purchaseOrderStatus)
              )
            }).length === 0 && (
              <div className="supplier-empty">
                <ClipboardList size={28} />
                <strong>No purchase orders found</strong>
                <span>Create a purchase order or adjust your search filters.</span>
              </div>
            )}
          </div>
        </div>
        {/* END HESABU PURCHASE ORDERS PANEL */}

        {/* HESABU CREATE PURCHASE ORDER MODAL */}
        {purchaseOrderModalOpen && (
          <div
            className="supplier-modal-backdrop"
            onClick={() => setPurchaseOrderModalOpen(false)}
          >
            <div
              className="supplier-modal purchase-order-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="supplier-modal-heading">
                <div>
                  <h3>Create purchase order</h3>
                  <p>Select a supplier and specify the products you want to order.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPurchaseOrderModalOpen(false)}
                  aria-label="Close purchase order form"
                >
                  <X size={19} />
                </button>
              </div>

              <form className="supplier-form purchase-order-form" onSubmit={savePurchaseOrder}>
                <label>
                  Supplier
                  <select
                    required
                    value={purchaseOrderForm.supplierId}
                    onChange={(event) =>
                      setPurchaseOrderForm((current) => ({
                        ...current,
                        supplierId: event.target.value,
                      }))
                    }
                  >
                    <option value="">Select an active supplier</option>
                    {suppliers
                      .filter((supplier) => supplier.status === 'Active')
                      .map((supplier) => (
                        <option key={supplier.id} value={supplier.id}>
                          {supplier.name}
                        </option>
                      ))}
                  </select>
                </label>

                <label>
                  Expected delivery date
                  <input
                    type="date"
                    value={purchaseOrderForm.expectedDeliveryDate}
                    onChange={(event) =>
                      setPurchaseOrderForm((current) => ({
                        ...current,
                        expectedDeliveryDate: event.target.value,
                      }))
                    }
                  />
                </label>

                <div className="purchase-order-items-heading">
                  <div>
                    <h4>Products to order</h4>
                    <p>Add each product once and enter its purchase quantity and unit cost.</p>
                  </div>
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() =>
                      setPurchaseOrderForm((current) => ({
                        ...current,
                        items: [
                          ...current.items,
                          { productId: '', quantity: '1', unitCost: '' },
                        ],
                      }))
                    }
                  >
                    <Plus size={15} />
                    Add product
                  </button>
                </div>

                <div className="purchase-order-form-lines">
                  {purchaseOrderForm.items.map((item, itemIndex) => (
                    <div className="purchase-order-form-line" key={itemIndex}>
                      <label>
                        Product
                        <select
                          required
                          value={item.productId}
                          onChange={(event) => {
                            const selectedProduct = inventoryProducts.find(
                              (product) => product.id === Number(event.target.value)
                            )

                            setPurchaseOrderForm((current) => ({
                              ...current,
                              items: current.items.map((line, index) =>
                                index === itemIndex
                                  ? {
                                      ...line,
                                      productId: event.target.value,
                                      unitCost:
                                        selectedProduct?.costPrice != null
                                          ? String(selectedProduct.costPrice)
                                          : '',
                                    }
                                  : line
                              ),
                            }))
                          }}
                        >
                          <option value="">Select product</option>
                          {inventoryProducts
                            .filter((product) =>
                              !purchaseOrderForm.items.some(
                                (other, index) =>
                                  index !== itemIndex &&
                                  Number(other.productId) === product.id
                              )
                            )
                            .map((product) => (
                              <option key={product.id} value={product.id}>
                                {product.name} ({product.sku})
                              </option>
                            ))}
                        </select>
                      </label>

                      <label>
                        Quantity
                        <input
                          required
                          type="number"
                          min="1"
                          step="1"
                          value={item.quantity}
                          onChange={(event) =>
                            setPurchaseOrderForm((current) => ({
                              ...current,
                              items: current.items.map((line, index) =>
                                index === itemIndex
                                  ? { ...line, quantity: event.target.value }
                                  : line
                              ),
                            }))
                          }
                        />
                      </label>

                      <label>
                        Unit cost (KES)
                        <input
                          required
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="Enter purchase cost"
                          value={item.unitCost}
                          onChange={(event) =>
                            setPurchaseOrderForm((current) => ({
                              ...current,
                              items: current.items.map((line, index) =>
                                index === itemIndex
                                  ? { ...line, unitCost: event.target.value }
                                  : line
                              ),
                            }))
                          }
                        />
                      </label>

                      <div className="purchase-order-line-total">
                        <span>Line total</span>
                        <strong>
                          {formatMoney(
                            (Number(item.quantity) || 0) *
                            (Number(item.unitCost) || 0)
                          )}
                        </strong>
                      </div>

                      <button
                        type="button"
                        className="purchase-order-remove-line"
                        disabled={purchaseOrderForm.items.length === 1}
                        onClick={() =>
                          setPurchaseOrderForm((current) => ({
                            ...current,
                            items: current.items.filter(
                              (_, index) => index !== itemIndex
                            ),
                          }))
                        }
                        aria-label="Remove product line"
                      >
                        <X size={17} />
                      </button>
                    </div>
                  ))}
                </div>

                <label className="purchase-order-notes">
                  Order notes
                  <textarea
                    rows="3"
                    value={purchaseOrderForm.notes}
                    onChange={(event) =>
                      setPurchaseOrderForm((current) => ({
                        ...current,
                        notes: event.target.value,
                      }))
                    }
                    placeholder="Additional instructions or delivery information..."
                  />
                </label>

                <div className="purchase-order-form-total">
                  <span>Estimated order total</span>
                  <strong>
                    {formatMoney(
                      purchaseOrderForm.items.reduce(
                        (sum, item) =>
                          sum +
                          (Number(item.quantity) || 0) *
                          (Number(item.unitCost) || 0),
                        0
                      )
                    )}
                  </strong>
                </div>

                <div className="supplier-form-actions">
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setPurchaseOrderModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="button-primary">
                    Create purchase order
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* HESABU PURCHASE ORDER DETAILS MODAL */}
        {purchaseOrderDetails && (
          <div
            className="supplier-modal-backdrop"
            onClick={() => setPurchaseOrderDetails(null)}
          >
            <div
              className="supplier-modal purchase-order-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="supplier-modal-heading">
                <div>
                  <h3>Purchase order details</h3>
                  <p>{purchaseOrderDetails.reference}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPurchaseOrderDetails(null)}
                  aria-label="Close purchase order details"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="purchase-order-detail-grid">
                <div>
                  <span>Supplier</span>
                  <strong>{purchaseOrderDetails.supplierName}</strong>
                </div>
                <div>
                  <span>Status</span>
                  <strong>{purchaseOrderDetails.status}</strong>
                </div>
                <div>
                  <span>Order date</span>
                  <strong>
                    {new Date(purchaseOrderDetails.createdAt).toLocaleDateString()}
                  </strong>
                </div>
                <div>
                  <span>Expected delivery</span>
                  <strong>
                    {purchaseOrderDetails.expectedDeliveryDate
                      ? new Date(`${purchaseOrderDetails.expectedDeliveryDate}T00:00:00`).toLocaleDateString()
                      : 'Not specified'}
                  </strong>
                </div>
              </div>

              <div className="purchase-order-detail-section">
                <h4>Ordered products</h4>
                <div className="table-container">
                  <table className="data-table purchase-order-detail-table">
                    <thead>
                      <tr>
                        <th>PRODUCT</th>
                        <th>ORDERED</th>
                        <th>RECEIVED</th>
                        <th>REMAINING</th>
                        <th>UNIT COST</th>
                        <th>TOTAL</th>
                      </tr>
                    </thead>
                    <tbody>
                      {purchaseOrderDetails.items.map((item) => (
                        <tr key={item.productId}>
                          <td>
                            <strong>{item.productName}</strong>
                            <span className="supplier-location">{item.sku}</span>
                          </td>
                          <td>{item.orderedQty}</td>
                          <td>{item.receivedQty}</td>
                          <td>{item.orderedQty - item.receivedQty}</td>
                          <td>{formatMoney(item.unitCost)}</td>
                          <td>{formatMoney(item.lineTotal)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="purchase-order-form-total">
                <span>Purchase order total</span>
                <strong>{formatMoney(purchaseOrderDetails.total)}</strong>
              </div>

              {purchaseOrderDetails.notes && (
                <div className="purchase-order-notes-display">
                  <strong>Order notes</strong>
                  <p>{purchaseOrderDetails.notes}</p>
                </div>
              )}

              <div className="supplier-form-actions">
                {purchaseOrderDetails.status === 'Ordered' && (
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => {
                      cancelPurchaseOrder(purchaseOrderDetails)
                    }}
                  >
                    Cancel order
                  </button>
                )}

                {purchaseOrderDetails.status !== 'Received' &&
                  purchaseOrderDetails.status !== 'Cancelled' && (
                    <button
                      type="button"
                      className="button-primary"
                      onClick={() => {
                        openReceivingModal(purchaseOrderDetails)
                        setPurchaseOrderDetails(null)
                      }}
                    >
                      Receive goods
                    </button>
                  )}
              </div>
            </div>
          </div>
        )}

        {/* HESABU RECEIVE GOODS MODAL */}
        {receivingOrder && (
          <div
            className="supplier-modal-backdrop"
            onClick={() => setReceivingOrder(null)}
          >
            <div
              className="supplier-modal purchase-order-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="supplier-modal-heading">
                <div>
                  <h3>Receive goods</h3>
                  <p>
                    {receivingOrder.reference} · {receivingOrder.supplierName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReceivingOrder(null)}
                  aria-label="Close goods receiving"
                >
                  <X size={19} />
                </button>
              </div>

              <form className="purchase-order-receiving-form" onSubmit={receivePurchaseOrder}>
                <p className="purchase-order-receiving-intro">
                  Enter the quantity physically received for each product.
                  You can receive the remaining goods in another delivery.
                </p>

                <div className="purchase-order-receiving-lines">
                  {receivingOrder.items.map((item) => {
                    const remainingQty = item.orderedQty - item.receivedQty

                    return (
                      <div className="purchase-order-receiving-line" key={item.productId}>
                        <div className="purchase-order-receiving-product">
                          <strong>{item.productName}</strong>
                          <span>{item.sku}</span>
                        </div>

                        <div className="purchase-order-receiving-quantities">
                          <span>Ordered: <strong>{item.orderedQty}</strong></span>
                          <span>Received: <strong>{item.receivedQty}</strong></span>
                          <span>Remaining: <strong>{remainingQty}</strong></span>
                        </div>

                        <label>
                          Receive now
                          <input
                            type="number"
                            min="0"
                            max={remainingQty}
                            step="1"
                            required
                            value={receivingQuantities[item.productId] ?? '0'}
                            onChange={(event) =>
                              setReceivingQuantities((current) => ({
                                ...current,
                                [item.productId]: event.target.value,
                              }))
                            }
                          />
                        </label>
                      </div>
                    )
                  })}
                </div>

                <div className="supplier-form-actions">
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setReceivingOrder(null)}
                  >
                    Close
                  </button>
                  <button type="submit" className="button-primary">
                    Confirm goods received
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {supplierModalOpen && (
          <div
            className="supplier-modal-backdrop"
            onClick={() => setSupplierModalOpen(false)}
          >
            <div
              className="supplier-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="supplier-modal-heading">
                <div>
                  <h3>{editingSupplier ? 'Edit supplier' : 'Add a supplier'}</h3>
                  <p>Enter the supplier's business and contact information.</p>
                </div>
                <button
                  className="supplier-modal-close"
                  onClick={() => setSupplierModalOpen(false)}
                  aria-label="Close supplier form"
                >
                  <X size={19} />
                </button>
              </div>

              <form className="supplier-form" onSubmit={saveSupplier}>
                <label>
                  Supplier / business name *
                  <input
                    required
                    value={supplierForm.name}
                    onChange={(event) =>
                      setSupplierForm({ ...supplierForm, name: event.target.value })
                    }
                    placeholder="e.g. Nairobi Wholesale Ltd"
                  />
                </label>

                <label>
                  Contact person *
                  <input
                    required
                    value={supplierForm.contactPerson}
                    onChange={(event) =>
                      setSupplierForm({ ...supplierForm, contactPerson: event.target.value })
                    }
                    placeholder="Full name"
                  />
                </label>

                <div className="supplier-form-row">
                  <label>
                    Phone number *
                    <input
                      required
                      value={supplierForm.phone}
                      onChange={(event) =>
                        setSupplierForm({ ...supplierForm, phone: event.target.value })
                      }
                      placeholder="07XX XXX XXX"
                    />
                  </label>

                  <label>
                    Email address
                    <input
                      type="email"
                      value={supplierForm.email}
                      onChange={(event) =>
                        setSupplierForm({ ...supplierForm, email: event.target.value })
                      }
                      placeholder="supplier@example.com"
                    />
                  </label>
                </div>

                <label>
                  Business location
                  <input
                    value={supplierForm.location}
                    onChange={(event) =>
                      setSupplierForm({ ...supplierForm, location: event.target.value })
                    }
                    placeholder="Town, city or address"
                  />
                </label>

                <div className="supplier-form-row">
                  <label>
                    Payment terms
                    <select
                      value={supplierForm.paymentTerms}
                      onChange={(event) =>
                        setSupplierForm({ ...supplierForm, paymentTerms: event.target.value })
                      }
                    >
                      <option>Cash on delivery</option>
                      <option>Net 7</option>
                      <option>Net 15</option>
                      <option>Net 30</option>
                      <option>Net 60</option>
                      <option>Prepaid</option>
                    </select>
                  </label>

                  <label>
                    Outstanding balance (KES)
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={supplierForm.outstanding}
                      onChange={(event) =>
                        setSupplierForm({ ...supplierForm, outstanding: event.target.value })
                      }
                    />
                  </label>
                </div>

                <label>
                  Supplier status
                  <select
                    value={supplierForm.status}
                    onChange={(event) =>
                      setSupplierForm({ ...supplierForm, status: event.target.value })
                    }
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>

                <label>
                  Notes
                  <textarea
                    rows="3"
                    value={supplierForm.notes}
                    onChange={(event) =>
                      setSupplierForm({ ...supplierForm, notes: event.target.value })
                    }
                    placeholder="Additional supplier information..."
                  />
                </label>

                <div className="supplier-form-actions">
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setSupplierModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="button-primary">
                    {editingSupplier ? 'Save changes' : 'Add supplier'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {selectedSupplier && (
          <div
            className="supplier-modal-backdrop"
            onClick={() => setSelectedSupplier(null)}
          >
            <div
              className="supplier-modal supplier-profile-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="supplier-modal-heading">
                <div>
                  <h3>{selectedSupplier.name}</h3>
                  <p>Supplier profile and account information</p>
                </div>
                <button
                  className="supplier-modal-close"
                  onClick={() => setSelectedSupplier(null)}
                  aria-label="Close supplier profile"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="supplier-profile-grid">
                <div><span>Contact person</span><strong>{selectedSupplier.contactPerson}</strong></div>
                <div><span>Phone</span><strong>{selectedSupplier.phone}</strong></div>
                <div><span>Email</span><strong>{selectedSupplier.email || 'Not provided'}</strong></div>
                <div><span>Location</span><strong>{selectedSupplier.location || 'Not provided'}</strong></div>
                <div><span>Payment terms</span><strong>{selectedSupplier.paymentTerms}</strong></div>
                <div><span>Account status</span><strong>{selectedSupplier.status}</strong></div>
                <div><span>Outstanding balance</span><strong>{formatMoney(selectedSupplier.outstanding)}</strong></div>
              </div>

              <div className="supplier-profile-notes">
                <span>Notes</span>
                <p>{selectedSupplier.notes || 'No additional notes recorded.'}</p>
              </div>

              <p className="module-note">
                Supplier information is stored in this frontend demonstration only.
              </p>

              <div className="supplier-form-actions">
                <button
                  className="button-secondary"
                  onClick={() => deleteSupplier(selectedSupplier.id)}
                >
                  Remove supplier
                </button>
                <button
                  className="button-primary"
                  onClick={() => {
                    const supplierToEdit = selectedSupplier
                    setSelectedSupplier(null)
                    openSupplierModal(supplierToEdit)
                  }}
                >
                  Edit supplier
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    )
  }
  if (page === 'Expenses') {
    return (
      <section className="module-page">
        <div className="module-toolbar">
          <div>
            <h2>Expenses Management</h2>
            <p>Record, monitor and manage your business expenses.</p>
          </div>
          <button
            className="button-primary"
            onClick={() => openExpenseModal()}
          >
            <Plus size={17} />
            Record expense
          </button>
        </div>

        <div className="module-stats">
          <div className="metric-card">
            <div className="metric-top">
              <span>Total expenses</span>
              <Wallet size={18} />
            </div>
            <div className="metric-value">
              {formatExpenseMoney(totalExpenses)}
            </div>
            <p className="expense-stat-note">All recorded expenses</p>
          </div>

          <div className="metric-card">
            <div className="metric-top">
              <span>This month's expenses</span>
              <CalendarDays size={18} />
            </div>
            <div className="metric-value">
              {formatExpenseMoney(currentMonthExpenses)}
            </div>
            <p className="expense-stat-note">Expenses recorded this month</p>
          </div>

          <div className="metric-card">
            <div className="metric-top">
              <span>Expense records</span>
              <ReceiptText size={18} />
            </div>
            <div className="metric-value">{expenses.length}</div>
            <p className="expense-stat-note">Total recorded entries</p>
          </div>

          <div className="metric-card">
            <div className="metric-top">
              <span>Average expense</span>
              <ChartNoAxesCombined size={18} />
            </div>
            <div className="metric-value">
              {formatExpenseMoney(averageExpense)}
            </div>
            <p className="expense-stat-note">Average per recorded entry</p>
          </div>
        </div>

        <div className="panel expense-panel">
          <div className="module-section-heading expense-section-heading">
            <div>
              <h3>Expense records</h3>
              <p>
                Showing {filteredExpenses.length} of {expenses.length} records
              </p>
            </div>

            <input
              className="module-search expense-search"
              type="search"
              placeholder="Search description, category or payee..."
              value={expenseSearch}
              onChange={(event) => setExpenseSearch(event.target.value)}
            />
          </div>

          <div className="expense-filters">
            <select
              value={expenseCategory}
              onChange={(event) => setExpenseCategory(event.target.value)}
              aria-label="Filter expenses by category"
            >
              <option value="All">All categories</option>
              {expenseCategories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={expensePeriod}
              onChange={(event) => setExpensePeriod(event.target.value)}
              aria-label="Filter expenses by period"
            >
              <option value="All">All dates</option>
              <option value="This month">This month</option>
            </select>

            <button
              className="expense-reset"
              onClick={() => {
                setExpenseSearch('')
                setExpenseCategory('All')
                setExpensePeriod('All')
              }}
            >
              Reset filters
            </button>
          </div>

          <div className="table-wrapper">
            <table className="expense-table">
              <thead>
                <tr>
                  <th>DESCRIPTION</th>
                  <th>CATEGORY</th>
                  <th>DATE</th>
                  <th>PAYMENT METHOD</th>
                  <th>AMOUNT</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.map((expense) => (
                  <tr key={expense.id}>
                    <td>
                      <div className="expense-description-cell">
                        <strong>{expense.description}</strong>
                        <span>{expense.payee || 'No payee specified'}</span>
                      </div>
                    </td>
                    <td>
                      <span className="expense-category-badge">
                        {expense.category}
                      </span>
                    </td>
                    <td>
                      {new Date(`${expense.date}T00:00:00`).toLocaleDateString(
                        'en-KE',
                        { day: '2-digit', month: 'short', year: 'numeric' }
                      )}
                    </td>
                    <td>{expense.paymentMethod}</td>
                    <td className="expense-amount">
                      {formatExpenseMoney(expense.amount)}
                    </td>
                    <td>
                      <div className="expense-actions">
                        <button onClick={() => setSelectedExpense(expense)}>
                          View
                        </button>
                        <button onClick={() => openExpenseModal(expense)}>
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredExpenses.length === 0 && (
            <div className="expense-empty">
              <Wallet size={29} />
              <strong>No expenses found</strong>
              <span>Try changing your filters or record a new expense.</span>
            </div>
          )}

          <p className="module-note expense-demo-note">
            Expense records are stored in this frontend demonstration only.
            They will reset when the application is refreshed.
          </p>
        </div>

        {expenseModalOpen && (
          <div
            className="expense-modal-backdrop"
            onClick={() => setExpenseModalOpen(false)}
          >
            <div
              className="expense-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="expense-modal-heading">
                <div>
                  <h3>{editingExpense ? 'Edit expense' : 'Record a new expense'}</h3>
                  <p>Enter the details of this business expense.</p>
                </div>
                <button
                  type="button"
                  className="supplier-modal-close"
                  onClick={() => setExpenseModalOpen(false)}
                  aria-label="Close expense form"
                >
                  <X size={19} />
                </button>
              </div>

              <form className="expense-form" onSubmit={saveExpense}>
                <label>
                  Expense description *
                  <input
                    required
                    value={expenseForm.description}
                    onChange={(event) => setExpenseForm({
                      ...expenseForm,
                      description: event.target.value,
                    })}
                    placeholder="e.g. Monthly office rent"
                  />
                </label>

                <div className="expense-form-row">
                  <label>
                    Category *
                    <select
                      required
                      value={expenseForm.category}
                      onChange={(event) => setExpenseForm({
                        ...expenseForm,
                        category: event.target.value,
                      })}
                    >
                      {expenseCategories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Amount (KES) *
                    <input
                      required
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={expenseForm.amount}
                      onChange={(event) => setExpenseForm({
                        ...expenseForm,
                        amount: event.target.value,
                      })}
                      placeholder="0.00"
                    />
                  </label>
                </div>

                <div className="expense-form-row">
                  <label>
                    Expense date *
                    <input
                      required
                      type="date"
                      value={expenseForm.date}
                      onChange={(event) => setExpenseForm({
                        ...expenseForm,
                        date: event.target.value,
                      })}
                    />
                  </label>

                  <label>
                    Payment method *
                    <select
                      value={expenseForm.paymentMethod}
                      onChange={(event) => setExpenseForm({
                        ...expenseForm,
                        paymentMethod: event.target.value,
                      })}
                    >
                      <option value="M-Pesa">M-Pesa</option>
                      <option value="Cash">Cash</option>
                      <option value="Card">Card</option>
                      <option value="Bank Transfer">Bank transfer</option>
                    </select>
                  </label>
                </div>

                <label>
                  Paid to / Payee
                  <input
                    value={expenseForm.payee}
                    onChange={(event) => setExpenseForm({
                      ...expenseForm,
                      payee: event.target.value,
                    })}
                    placeholder="Supplier or recipient name"
                  />
                </label>

                <label>
                  Notes
                  <textarea
                    rows="3"
                    value={expenseForm.notes}
                    onChange={(event) => setExpenseForm({
                      ...expenseForm,
                      notes: event.target.value,
                    })}
                    placeholder="Additional information about this expense..."
                  />
                </label>

                <div className="expense-form-actions">
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setExpenseModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="button-primary">
                    {editingExpense ? 'Save changes' : 'Record expense'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {selectedExpense && (
          <div
            className="expense-modal-backdrop"
            onClick={() => setSelectedExpense(null)}
          >
            <div
              className="expense-modal expense-profile-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="expense-modal-heading">
                <div>
                  <h3>{selectedExpense.description}</h3>
                  <p>Expense record details</p>
                </div>
                <button
                  className="supplier-modal-close"
                  onClick={() => setSelectedExpense(null)}
                  aria-label="Close expense details"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="expense-profile-grid">
                <div>
                  <span>Category</span>
                  <strong>{selectedExpense.category}</strong>
                </div>
                <div>
                  <span>Amount</span>
                  <strong>{formatExpenseMoney(selectedExpense.amount)}</strong>
                </div>
                <div>
                  <span>Date</span>
                  <strong>{selectedExpense.date}</strong>
                </div>
                <div>
                  <span>Payment method</span>
                  <strong>{selectedExpense.paymentMethod}</strong>
                </div>
                <div>
                  <span>Paid to / Payee</span>
                  <strong>{selectedExpense.payee || 'Not provided'}</strong>
                </div>
              </div>

              <div className="expense-profile-notes">
                <span>Notes</span>
                <p>{selectedExpense.notes || 'No additional notes recorded.'}</p>
              </div>

              <p className="module-note">
                This expense record is part of the frontend demonstration.
              </p>

              <div className="expense-form-actions">
                <button
                  className="button-secondary"
                  onClick={() => deleteExpense(selectedExpense.id)}
                >
                  Delete expense
                </button>
                <button
                  className="button-primary"
                  onClick={() => {
                    const expenseToEdit = selectedExpense
                    setSelectedExpense(null)
                    openExpenseModal(expenseToEdit)
                  }}
                >
                  Edit expense
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    )
  }
  if (page === 'Transactions') {
    return (
      <section className="module-page">
        <div className="module-toolbar">
          <div>
            <h2>Transactions & Sales</h2>
            <p>Track sales, review payments and manage transaction records.</p>
          </div>
          <span className="pos-demo-label">DEMO ENVIRONMENT</span>
        </div>

        <div className="module-stats">
          <div className="metric-card">
            <div className="metric-top"><span>Total transactions</span></div>
            <div className="metric-value">{salesTransactions.length}</div>
            <p className="transaction-stat-note">All recorded transactions</p>
          </div>
          <div className="metric-card">
            <div className="metric-top"><span>Completed sales</span></div>
            <div className="metric-value">{completedTransactions.length}</div>
            <p className="transaction-stat-note">Successfully completed</p>
          </div>
          <div className="metric-card">
            <div className="metric-top"><span>Pending payments</span></div>
            <div className="metric-value">{pendingTransactions.length}</div>
            <p className="transaction-stat-note">Awaiting confirmation</p>
          </div>
          <div className="metric-card">
            <div className="metric-top"><span>Completed revenue</span></div>
            <div className="metric-value transaction-revenue">
              {formatMoney(transactionRevenue)}
            </div>
            <p className="transaction-stat-note">
              {refundedTransactions.length} refunded transaction(s)
            </p>
          </div>
        </div>

        <div className="panel module-table-panel transaction-panel">
          <div className="module-section-heading transaction-heading">
            <div>
              <h3>All transactions</h3>
              <p>{filteredTransactions.length} of {salesTransactions.length} records displayed</p>
            </div>
            <input
              className="module-search transaction-search"
              type="search"
              placeholder="Search reference or customer..."
              value={transactionSearch}
              onChange={(event) => setTransactionSearch(event.target.value)}
            />
          </div>

          <div className="transaction-filters">
            <select
              value={transactionStatus}
              onChange={(event) => setTransactionStatus(event.target.value)}
              aria-label="Filter by transaction status"
            >
              <option value="All">All statuses</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Refunded">Refunded</option>
            </select>

            <select
              value={transactionMethod}
              onChange={(event) => setTransactionMethod(event.target.value)}
              aria-label="Filter by payment method"
            >
              <option value="All">All payment methods</option>
              <option value="M-Pesa">M-Pesa</option>
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>

            </select>

            <button
              className="transaction-reset"
              onClick={() => {
                setTransactionSearch('')
                setTransactionStatus('All')
                setTransactionMethod('All')
              }}
            >
              Reset filters
            </button>
          </div>

          <div className="table-wrapper">
            <table className="transaction-table">
              <thead>
                <tr>
                  <th>REFERENCE</th>
                  <th>CUSTOMER</th>
                  <th>DATE</th>
                  <th>PAYMENT METHOD</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <strong className="transaction-reference">
                        {transaction.reference}
                      </strong>
                    </td>
                    <td>{transaction.customer}</td>
                    <td>{transaction.date}</td>
                    <td>{transaction.method}</td>
                    <td>
                      <strong>{formatMoney(transaction.total)}</strong>
                    </td>
                    <td>
                      <span className={`transaction-status ${transaction.status.toLowerCase()}`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="transaction-view-button"
                        onClick={() => setSelectedTransaction(transaction)}
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredTransactions.length === 0 && (
              <div className="transaction-empty">
                <ReceiptText size={28} />
                <strong>No transactions found</strong>
                <span>Try another search term or change your filters.</span>
              </div>
            )}
          </div>
        </div>

        <p className="module-note">
          Demonstration data only. Transaction records and payment status changes
          are stored temporarily in frontend memory. No real payments or refunds occur.
        </p>

        {selectedTransaction && (
          <div className="pos-modal-backdrop">
            <div className="pos-modal transaction-modal">
              <div className="pos-modal-header">
                <div>
                  <h2>Transaction details</h2>
                  <p>{selectedTransaction.reference}</p>
                </div>
                <button
                  className="pos-modal-close"
                  onClick={() => setSelectedTransaction(null)}
                  aria-label="Close transaction details"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="transaction-detail-grid">
                <div>
                  <span>Customer</span>
                  <strong>{selectedTransaction.customer}</strong>
                </div>
                <div>
                  <span>Date</span>
                  <strong>{selectedTransaction.date}</strong>
                </div>
                <div>
                  <span>Payment method</span>
                  <strong>{selectedTransaction.method}</strong>
                </div>
                <div>
                  <span>Status</span>
                  <strong>
                    <span className={`transaction-status ${selectedTransaction.status.toLowerCase()}`}>
                      {selectedTransaction.status}
                    </span>
                  </strong>
                </div>
              </div>

              <h3 className="transaction-items-heading">Items purchased</h3>
              <div className="transaction-items-list">
                {selectedTransaction.items.map((item, index) => (
                  <div key={`${item.name}-${index}`}>
                    <div>
                      <strong>{item.name}</strong>
                      <span>Quantity: {item.quantity}</span>
                    </div>
                    <strong>{formatMoney(item.price * item.quantity)}</strong>
                  </div>
                ))}
              </div>

              <div className="transaction-total-row">
                <span>Transaction total</span>
                <strong>{formatMoney(selectedTransaction.total)}</strong>
              </div>

              {selectedTransaction.status === 'Pending' && (
                <button
                  className="button-primary checkout-button"
                  onClick={() => updateTransactionStatus(selectedTransaction.id, 'Completed')}
                >
                  Mark as completed (demo)
                </button>
              )}

              {selectedTransaction.status === 'Completed' && (
                <button
                  className="transaction-refund-button"
                  onClick={() => updateTransactionStatus(selectedTransaction.id, 'Refunded')}
                >
                  Simulate refund
                </button>
              )}

              {selectedTransaction.status === 'Refunded' && (
                <p className="transaction-refunded-note">
                  This demonstration transaction has been marked as refunded.
                </p>
              )}

              <p className="module-note">
                This is a frontend simulation. No payment provider or financial
                transaction is connected.
              </p>
            </div>
          </div>
        )}
      </section>
    )
  }
  if (page === 'Inventory') {
    return (
      <section className="module-page">
        <div className="module-toolbar">
          <div>
            <h2>Inventory Management</h2>
            <p>Manage your products, monitor stock levels and update quantities.</p>
          </div>
          <button className="button-primary" onClick={() => openInventoryModal()}>
            <Plus size={17} /> Add product
          </button>
        </div>

        <div className="module-stats">
          <div className="metric-card">
            <div className="metric-top"><span>Total products</span></div>
            <div className="metric-value">{inventoryProducts.length}</div>
            <p className="inventory-stat-note">Products in your catalogue</p>
          </div>
          <div className="metric-card">
            <div className="metric-top"><span>Low stock items</span></div>
            <div className="metric-value">{lowStockCount}</div>
            <p className="inventory-stat-note">At or below product reorder level</p>
          </div>
          <div className="metric-card">
            <div className="metric-top"><span>Out of stock</span></div>
            <div className="metric-value">{outOfStockCount}</div>
            <p className="inventory-stat-note">Products needing replenishment</p>
          </div>
          <div className="metric-card">
            <div className="metric-top"><span>Inventory value</span></div>
            <div className="metric-value inventory-value">
              {formatMoney(inventoryValue)}
            </div>
            <p className="inventory-stat-note">Based on current selling prices</p>
          </div>
        </div>

        <div className="panel module-table-panel inventory-panel">
          <div className="module-section-heading inventory-heading">
            <div>
              <h3>Product catalogue</h3>
              <p>{filteredInventory.length} of {inventoryProducts.length} products displayed</p>
            </div>
            <input
              className="module-search inventory-search"
              type="search"
              placeholder="Search product or SKU..."
              value={inventorySearch}
              onChange={(event) => setInventorySearch(event.target.value)}
            />
          </div>

          <div className="inventory-filters">
            <div className="inventory-category-filters">
              {inventoryCategories.map((category) => (
                <button
                  key={category}
                  className={`pos-category ${inventoryCategory === category ? 'active' : ''}`}
                  onClick={() => setInventoryCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <select
              className="inventory-status-select"
              value={inventoryStatus}
              onChange={(event) => setInventoryStatus(event.target.value)}
              aria-label="Filter by stock status"
            >
              <option value="All">All stock statuses</option>
              <option value="In stock">In stock</option>
              <option value="Low stock">Low stock</option>
              <option value="Out of stock">Out of stock</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>PRODUCT</th>
                  <th>SKU</th>
                  <th>CATEGORY</th>
                  <th>UNIT PRICE</th>
                  <th>QUANTITY</th>
                  <th>STOCK STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map((product) => {
                  const status =
                    product.stock === 0
                      ? 'Out of stock'
                      : isProductLowStock(product)
                        ? 'Low stock'
                        : 'In stock'

                  return (
                    <tr key={product.id}>
                      <td>
                        <div className="inventory-product-cell">
                          {product.imageData ? (
                            <img
                              className="inventory-product-thumbnail"
                              src={product.imageData}
                              alt={product.name}
                            />
                          ) : (
                            <div className="inventory-product-thumbnail inventory-product-placeholder">
                              <Package size={18} />
                            </div>
                          )}
                          <strong className="inventory-product-name">
                            {product.name}
                          </strong>
                        </div>
                      </td>
                      <td>{product.sku}</td>
                      <td>{product.category}</td>
                      <td>{formatMoney(product.price)}</td>
                      <td>
                        <div className="inventory-quantity">
                          <button
                            onClick={() => adjustInventoryStock(product.id, -1)}
                            disabled={product.stock === 0}
                            aria-label={`Reduce ${product.name} stock`}
                          >
                            -
                          </button>
                          <strong>{product.stock}</strong>
                          <button
                            onClick={() => adjustInventoryStock(product.id, 1)}
                            aria-label={`Increase ${product.name} stock`}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>
                        <span className={`inventory-status ${status.toLowerCase().replaceAll(' ', '-')}`}>
                          {status}
                        </span>
                      </td>
                      <td>
                        <div className="inventory-actions">
                          <button onClick={() => openInventoryModal(product)}>Edit</button>
                          <button
                            className="inventory-delete"
                            onClick={() => deleteInventoryProduct(product.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>

            {filteredInventory.length === 0 && (
              <div className="inventory-empty">
                <Package size={28} />
                <strong>No products found</strong>
                <span>Try changing your search or filters.</span>
              </div>
            )}
          </div>
        </div>

                <section className="panel stock-movement-panel">
          <div className="module-section-heading stock-movement-heading">
            <div>
              <h3>Stock movement history</h3>
              <p>{stockMovements.length} recorded stock movements</p>
            </div>

            <input
              className="module-search"
              type="search"
              placeholder="Search product, SKU or reference..."
              value={stockMovementSearch}
              onChange={(event) => setStockMovementSearch(event.target.value)}
            />
          </div>

          <div className="stock-movement-filters">
            <select
              className="inventory-status-select"
              value={stockMovementType}
              onChange={(event) => setStockMovementType(event.target.value)}
              aria-label="Filter stock movement type"
            >
              <option value="All">All movement types</option>
              <option value="Opening Stock">Opening stock</option>
              <option value="Stock In">Stock in</option>
              <option value="Stock Out">Stock out</option>
              <option value="Sale">POS sales</option>
              <option value="Purchase Receipt">Purchase receipts</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table className="inventory-table stock-movement-table">
              <thead>
                <tr>
                  <th>DATE & TIME</th>
                  <th>PRODUCT</th>
                  <th>SKU</th>
                  <th>TYPE</th>
                  <th>QUANTITY</th>
                  <th>PREVIOUS STOCK</th>
                  <th>NEW STOCK</th>
                  <th>REFERENCE / REASON</th>
                </tr>
              </thead>

              <tbody>
                {stockMovements
                  .filter((movement) => {
                    const query = stockMovementSearch.trim().toLowerCase()

                    const matchesSearch =
                      movement.productName.toLowerCase().includes(query) ||
                      movement.sku.toLowerCase().includes(query) ||
                      movement.reference.toLowerCase().includes(query) ||
                      movement.reason.toLowerCase().includes(query)

                    const matchesType =
                      stockMovementType === 'All' ||
                      movement.type === stockMovementType

                    return matchesSearch && matchesType
                  })
                  .map((movement) => (
                    <tr key={movement.id}>
                      <td>{new Date(movement.date).toLocaleString()}</td>
                      <td><strong>{movement.productName}</strong></td>
                      <td>{movement.sku}</td>
                      <td>
                        <span className={`stock-movement-badge ${movement.type.toLowerCase().replaceAll(' ', '-')}`}>
                          {movement.type}
                        </span>
                      </td>
                      <td>
                        <strong className={
                          movement.type === 'Sale' || movement.type === 'Stock Out'
                            ? 'stock-movement-negative'
                            : 'stock-movement-positive'
                        }>
                          {movement.type === 'Sale' || movement.type === 'Stock Out'
                            ? '-'
                            : '+'}
                          {movement.quantity}
                        </strong>
                      </td>
                      <td>{movement.previousStock}</td>
                      <td>{movement.newStock}</td>
                      <td>
                        <div className="stock-movement-reference">
                          <strong>{movement.reference}</strong>
                          <span>{movement.reason}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>

            {stockMovements.filter((movement) => {
              const query = stockMovementSearch.trim().toLowerCase()

              const matchesSearch =
                movement.productName.toLowerCase().includes(query) ||
                movement.sku.toLowerCase().includes(query) ||
                movement.reference.toLowerCase().includes(query) ||
                movement.reason.toLowerCase().includes(query)

              const matchesType =
                stockMovementType === 'All' ||
                movement.type === stockMovementType

              return matchesSearch && matchesType
            }).length === 0 && (
              <div className="inventory-empty">
                <ClipboardList size={28} />
                <strong>No stock movements found</strong>
                <span>Stock changes will appear here when they are recorded.</span>
              </div>
            )}
          </div>
        </section>
<p className="module-note">
          Frontend demonstration: inventory changes are held in browser memory only.
          They will not persist after a page refresh until backend storage is implemented.
        </p>

        {inventoryModalOpen && (
          <div className="pos-modal-backdrop">
            <div className="pos-modal inventory-modal">
              <div className="pos-modal-header">
                <div>
                  <h2>{editingProduct ? 'Edit product' : 'Add new product'}</h2>
                  <p>Enter the product information below.</p>
                </div>
                <button
                  className="pos-modal-close"
                  onClick={() => setInventoryModalOpen(false)}
                  aria-label="Close product form"
                >
                  <X size={20} />
                </button>
              </div>

              <form className="inventory-form" onSubmit={saveInventoryProduct}>
                <label>
                  Product name
                  <input
                    required
                    value={inventoryForm.name}
                    onChange={(event) => setInventoryForm({
                      ...inventoryForm, name: event.target.value,
                    })}
                    placeholder="e.g. Wireless Mouse"
                  />
                </label>

                <label>
                  SKU / Product code
                  <input
                    required
                    value={inventoryForm.sku}
                    onChange={(event) => setInventoryForm({
                      ...inventoryForm, sku: event.target.value,
                    })}
                    placeholder="e.g. HES-010"
                  />
                </label>

                <label>
                  Category
                  <select
                    value={inventoryForm.category}
                    onChange={(event) => setInventoryForm({
                      ...inventoryForm, category: event.target.value,
                    })}
                  >
                    <option>Electronics</option>
                    <option>Accessories</option>
                    <option>Stationery</option>
                    <option>General</option>
                    <option>Food and beverages</option>
                    <option>Clothing</option>
                  </select>
                </label>

                <div className="inventory-form-row">
                  <label>
                    Brand
                    <input
                      value={inventoryForm.brand}
                      onChange={(event) => setInventoryForm({
                        ...inventoryForm, brand: event.target.value,
                      })}
                      placeholder="e.g. Logitech"
                    />
                  </label>

                  <label>
                    Barcode
                    <input
                      value={inventoryForm.barcode}
                      onChange={(event) => setInventoryForm({
                        ...inventoryForm, barcode: event.target.value,
                      })}
                      placeholder="Enter product barcode"
                    />
                  </label>
                </div>

                <label>
                  Product description
                  <textarea
                    rows="3"
                    value={inventoryForm.description}
                    onChange={(event) => setInventoryForm({
                      ...inventoryForm, description: event.target.value,
                    })}
                    placeholder="Describe the product, its features and details..."
                  />
                </label>

                <label className="inventory-image-upload">
                  {inventoryForm.imageData ? 'Replace product image' : 'Upload product image'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    capture="environment"
                    onClick={(event) => {
                      event.currentTarget.value = ''
                    }}
                    onChange={handleMainProductImage}
                  />
                  <span className="inventory-image-help">
                    JPG, PNG or WebP. Maximum size: 5 MB.
                  </span>
                  {inventoryForm.imageData && (
                    <img
                      className="inventory-image-preview"
                      src={inventoryForm.imageData}
                      alt="Product preview"
                    />
                  )}
                </label>
                {inventoryForm.imageData && (
                  <button
                    type="button"
                    className="inventory-image-remove"
                    onClick={() => setInventoryForm((current) => ({
                      ...current,
                      imageData: '',
                    }))}
                  >
                    Remove image
                  </button>
                )}
                <div className="inventory-gallery-section">
                  <label className="inventory-gallery-upload">
                    Add additional product images
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleAdditionalProductImages}
                    />
                    <span className="inventory-image-help">
                      Up to 5 additional images. JPG, PNG or WebP. Maximum 5 MB each.
                    </span>
                  </label>

                  {inventoryForm.additionalImages.length > 0 && (
                    <div className="inventory-gallery-grid">
                      {inventoryForm.additionalImages.map((image, index) => (
                        <div className="inventory-gallery-item" key={`${index}-${image.slice(-24)}`}>
                          <img src={image} alt={`Additional product view ${index + 1}`} />
                          <button
                            type="button"
                            onClick={() => setInventoryForm((current) => ({
                              ...current,
                              additionalImages: current.additionalImages.filter(
                                (_, imageIndex) => imageIndex !== index
                              ),
                            }))}
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

<div className="inventory-form-row">
                  <label>
                    Unit cost price (KES)
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={inventoryForm.costPrice}
                      onChange={(event) => setInventoryForm({
                        ...inventoryForm, costPrice: event.target.value,
                      })}
                      placeholder="Optional"
                    />
                  </label>

                  <label>
                    Reorder level
                    <input
                      required
                      type="number"
                      min="0"
                      step="1"
                      value={inventoryForm.reorderLevel}
                      onChange={(event) => setInventoryForm({
                        ...inventoryForm, reorderLevel: event.target.value,
                      })}
                      placeholder="10"
                    />
                  </label>
                </div>

                <div className="inventory-form-row">
                  <label>
                    Unit price (KES)
                    <input
                      required
                      type="number"
                      min="0"
                      step="0.01"
                      value={inventoryForm.price}
                      onChange={(event) => setInventoryForm({
                        ...inventoryForm, price: event.target.value,
                      })}
                      placeholder="0.00"
                    />
                  </label>

                  <label>
                    Opening stock
                    <input
                      required
                      type="number"
                      min="0"
                      step="1"
                      value={inventoryForm.stock}
                      onChange={(event) => setInventoryForm({
                        ...inventoryForm, stock: event.target.value,
                      })}
                      placeholder="0"
                    />
                  </label>
                </div>

                <button className="button-primary checkout-button" type="submit">
                  {editingProduct ? 'Save changes' : 'Add product to inventory'}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    )
  }
  // REPORTS_ANALYTICS_PAGE
  if (page === 'Reports') {
    return (
      <section className="module-page reports-page">
        <div className="module-toolbar reports-toolbar">
          <div>
            <h2>Reports &amp; Analytics</h2>
            <p>Understand your business performance and financial activity.</p>
          </div>

          <button className="button-primary" onClick={exportReportsCsv}>
            <Download size={17} />
            Export report
          </button>
        </div>

        <div className="reports-notice">
          <span className="reports-notice-dot" />
          Demonstration data: figures are calculated from the sample transactions
          and expenses currently stored in this frontend.
        </div>

        <div className="reports-period-panel">
          <div>
            <strong>Reporting period</strong>
            <span>Choose the period used for the figures below.</span>
          </div>

          <div className="reports-period-options">
            {['This week', 'This month', 'This year', 'All time'].map((period) => (
              <button
                key={period}
                className={reportPeriod === period ? 'active' : ''}
                onClick={() => setReportPeriod(period)}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        <div className="reports-stat-grid">
          <article className="reports-stat-card">
            <div className="reports-stat-heading">
              <span>Sales revenue</span>
              <span className="reports-stat-icon revenue-icon">
                <ChartNoAxesCombined size={18} />
              </span>
            </div>
            <strong>{formatReportMoney(reportRevenue)}</strong>
            <small>Completed sales only</small>
          </article>

          <article className="reports-stat-card">
            <div className="reports-stat-heading">
              <span>Recorded expenses</span>
              <span className="reports-stat-icon expense-icon">
                <Wallet size={18} />
              </span>
            </div>
            <strong>{formatReportMoney(reportExpenseTotal)}</strong>
            <small>{reportExpenses.length} expense records</small>
          </article>

          <article className="reports-stat-card">
            <div className="reports-stat-heading">
              <span>Estimated operating result</span>
              <span className="reports-stat-icon profit-icon">
                <ArrowUpRight size={18} />
              </span>
            </div>
            <strong className={reportProfit < 0 ? 'negative-value' : ''}>
              {formatReportMoney(reportProfit)}
            </strong>
            <small>Revenue less recorded expenses</small>
          </article>

          <article className="reports-stat-card">
            <div className="reports-stat-heading">
              <span>Completed sales</span>
              <span className="reports-stat-icon sales-icon">
                <ReceiptText size={18} />
              </span>
            </div>
            <strong>{completedReportTransactions.length}</strong>
            <small>
              Average sale: {formatReportMoney(reportAverageSale)}
            </small>
          </article>
        </div>

        <div className="reports-content-grid">
          <section className="panel reports-panel">
            <div className="reports-panel-heading">
              <div>
                <h3>Sales transactions</h3>
                <p>Sales records included in the selected period.</p>
              </div>
              <span className="reports-count">
                {reportTransactions.length} records
              </span>
            </div>

            {reportTransactions.length > 0 ? (
              <div className="table-wrapper">
                <table className="reports-table">
                  <thead>
                    <tr>
                      <th>REFERENCE</th>
                      <th>CUSTOMER</th>
                      <th>DATE</th>
                      <th>AMOUNT</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportTransactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td className="reports-reference">{transaction.id}</td>
                        <td>{transaction.customer}</td>
                        <td>{transaction.date}</td>
                        <td className="reports-money">
                          {formatReportMoney(transaction.numericAmount)}
                        </td>
                        <td>
                          <span className={`reports-status ${transaction.status.toLowerCase()}`}>
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="reports-empty">
                No sales transactions were found for this period.
              </div>
            )}
          </section>

          <section className="panel reports-panel">
            <div className="reports-panel-heading">
              <div>
                <h3>Expenses by category</h3>
                <p>How recorded expenses are distributed.</p>
              </div>
            </div>

            {reportExpenseCategories.length > 0 ? (
              <div className="reports-category-list">
                {reportExpenseCategories.map((item) => (
                  <div className="reports-category-item" key={item.category}>
                    <div className="reports-category-details">
                      <strong>{item.category}</strong>
                      <span>{formatReportMoney(item.amount)}</span>
                    </div>
                    <div className="reports-category-track">
                      <span
                        style={{
                          width: `${(item.amount / reportMaximumExpense) * 100}%`,
                        }}
                      />
                    </div>
                    <small>
                      {reportExpenseTotal > 0
                        ? `${((item.amount / reportExpenseTotal) * 100).toFixed(1)}% of expenses`
                        : '0% of expenses'}
                    </small>
                  </div>
                ))}
              </div>
            ) : (
              <div className="reports-empty">
                No expense records were found for this period.
              </div>
            )}
          </section>
        </div>

        <div className="reports-bottom-grid">
          <section className="panel reports-summary-panel">
            <div className="reports-panel-heading">
              <div>
                <h3>Financial summary</h3>
                <p>Summary of the selected reporting period.</p>
              </div>
            </div>

            <div className="reports-summary-row">
              <span>Completed sales revenue</span>
              <strong>{formatReportMoney(reportRevenue)}</strong>
            </div>
            <div className="reports-summary-row">
              <span>Recorded expenses</span>
              <strong>{formatReportMoney(reportExpenseTotal)}</strong>
            </div>
            <div className="reports-summary-row reports-summary-total">
              <span>Estimated operating result</span>
              <strong>{formatReportMoney(reportProfit)}</strong>
            </div>
            <p className="reports-footnote">
              This estimate excludes taxes, refunds, cost of goods sold and
              other financial adjustments not represented in the demo records.
            </p>
          </section>

          <section className="panel reports-summary-panel">
            <div className="reports-panel-heading">
              <div>
                <h3>Report information</h3>
                <p>Data coverage for this report.</p>
              </div>
            </div>

            <div className="reports-summary-row">
              <span>Reporting period</span>
              <strong>{reportPeriod}</strong>
            </div>
            <div className="reports-summary-row">
              <span>Sales records</span>
              <strong>{reportTransactions.length}</strong>
            </div>
            <div className="reports-summary-row">
              <span>Completed sales</span>
              <strong>{completedReportTransactions.length}</strong>
            </div>
            <div className="reports-summary-row">
              <span>Expense records</span>
              <strong>{reportExpenses.length}</strong>
            </div>
          </section>
        </div>
      </section>
    )
  }

  // HESABU_SETTINGS_PAGE
  if (page === 'Settings') {
    const settingsSections = [
      'Business Profile',
      'Payment Methods',
      'Tax & Receipts',
      'General Preferences',
      'Branches',
      'Team & Permissions',
    ]

    return (
      <section className="module-page settings-page">
        <div className="module-toolbar settings-toolbar">
          <div>
            <h2>Business Settings</h2>
            <p>Manage your business information and workspace preferences.</p>
          </div>

          <button
            className="button-primary"
            type="submit"
            form="hesabu-settings-form"
          >
            <Store size={16} />
            Save changes
          </button>
        </div>

        <div className="settings-notice">
          <span className="settings-notice-dot"></span>
          These settings are currently stored in this browser for demonstration.
          They are not yet connected to a live business account or payment provider.
        </div>

        {settingsSaved && (
          <div className="settings-success">
            <span>✓</span>
            Your settings have been saved successfully.
          </div>
        )}

        <div className="settings-layout">
          <aside className="panel settings-navigation">
            <div className="settings-navigation-heading">
              <h3>Configuration</h3>
              <p>Choose a settings category.</p>
            </div>

            {settingsSections.map((section) => (
              <button
                type="button"
                key={section}
                className={`settings-nav-button ${
                  settingsSection === section ? 'active' : ''
                }`}
                onClick={() => setSettingsSection(section)}
              >
                {section === 'Business Profile' && <Store size={17} />}
                {section === 'Payment Methods' && <CreditCard size={17} />}
                {section === 'Tax & Receipts' && <ReceiptText size={17} />}
                {section === 'General Preferences' && <Settings size={17} />}
                {section === 'Branches' && <Store size={17} />}
                {section === 'Team & Permissions' && <Users size={17} />}
                <span>{section}</span>
                <ArrowRight size={14} className="settings-nav-arrow" />
              </button>
            ))}

            <div className="settings-navigation-note">
              <strong>HESABU POS</strong>
              <span>Business management, simplified.</span>
            </div>
          </aside>

          <form
            id="hesabu-settings-form"
            className="panel settings-form"
            onSubmit={saveBusinessSettings}
          >
            {settingsSection === 'Business Profile' && (
              <>
                <div className="settings-section-heading">
                  <div className="settings-heading-icon">
                    <Store size={19} />
                  </div>
                  <div>
                    <h3>Business Profile</h3>
                    <p>Basic information used across your business workspace.</p>
                  </div>
                </div>

                <div className="settings-fields-grid">
                  <label className="settings-field">
                    <span>Business name *</span>
                    <input
                      type="text"
                      required
                      value={settingsData.business.name}
                      onChange={(event) =>
                        updateSettings('business', 'name', event.target.value)
                      }
                      placeholder="Enter your business name"
                    />
                  </label>

                  <label className="settings-field">
                    <span>Industry *</span>
                    <select
                      required
                      value={settingsData.business.industry}
                      onChange={(event) =>
                        updateSettings('business', 'industry', event.target.value)
                      }
                    >
                      <option value="Retail">Retail</option>
                      <option value="Supermarket">Supermarket</option>
                      <option value="Restaurant">Restaurant</option>
                      <option value="Pharmacy">Pharmacy</option>
                      <option value="Wholesale">Wholesale</option>
                      <option value="Fashion">Fashion</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>

                  <label className="settings-field">
                    <span>Business email *</span>
                    <input
                      type="email"
                      required
                      value={settingsData.business.email}
                      onChange={(event) =>
                        updateSettings('business', 'email', event.target.value)
                      }
                      placeholder="business@example.com"
                    />
                  </label>

                  <label className="settings-field">
                    <span>Business phone *</span>
                    <input
                      type="tel"
                      required
                      value={settingsData.business.phone}
                      onChange={(event) =>
                        updateSettings('business', 'phone', event.target.value)
                      }
                      placeholder="+254 700 000 000"
                    />
                  </label>

                  <label className="settings-field settings-field-full">
                    <span>Business address</span>
                    <input
                      type="text"
                      value={settingsData.business.address}
                      onChange={(event) =>
                        updateSettings('business', 'address', event.target.value)
                      }
                      placeholder="Street, town or city"
                    />
                  </label>

                  <label className="settings-field">
                    <span>Website</span>
                    <input
                      type="url"
                      value={settingsData.business.website}
                      onChange={(event) =>
                        updateSettings('business', 'website', event.target.value)
                      }
                      placeholder="https://example.com"
                    />
                  </label>

                  <label className="settings-field">
                    <span>KRA PIN / Tax number</span>
                    <input
                      type="text"
                      value={settingsData.business.taxNumber}
                      onChange={(event) =>
                        updateSettings('business', 'taxNumber', event.target.value)
                      }
                      placeholder="Enter tax registration number"
                    />
                  </label>
                </div>
              </>
            )}

            {settingsSection === 'Payment Methods' && (
              <>
                <div className="settings-section-heading">
                  <div className="settings-heading-icon">
                    <CreditCard size={19} />
                  </div>
                  <div>
                    <h3>Payment Methods</h3>
                    <p>Choose which payment methods are available at checkout.</p>
                  </div>
                </div>

                <div className="settings-payment-list">
                  {[
                    { key: 'cash', title: 'Cash', description: 'Accept cash payments', icon: Banknote },
                    { key: 'mpesa', title: 'M-Pesa', description: 'Record mobile money payments', icon: Wallet },
                    { key: 'card', title: 'Card', description: 'Record debit and credit card payments', icon: CreditCard },
                    { key: 'bank', title: 'Bank Transfer', description: 'Record payments made through bank transfer', icon: Store },
                  ].map((method) => {
                    const MethodIcon = method.icon

                    return (
                      <div className="settings-payment-item" key={method.key}>
                        <div className="settings-payment-icon">
                          <MethodIcon size={19} />
                        </div>

                        <div className="settings-payment-description">
                          <strong>{method.title}</strong>
                          <span>{method.description}</span>
                        </div>

                        <label className="settings-switch">
                          <input
                            type="checkbox"
                            checked={settingsData.payments[method.key]}
                            onChange={(event) =>
                              updateSettings(
                                'payments',
                                method.key,
                                event.target.checked
                              )
                            }
                          />
                          <span></span>
                        </label>
                      </div>
                    )
                  })}
                </div>

                <label className="settings-field settings-default-payment">
                  <span>Default payment method</span>
                  <select
                    value={settingsData.payments.defaultMethod}
                    onChange={(event) =>
                      updateSettings(
                        'payments',
                        'defaultMethod',
                        event.target.value
                      )
                    }
                  >
                    {[
                      { key: 'cash', value: 'Cash' },
                      { key: 'mpesa', value: 'M-Pesa' },
                      { key: 'card', value: 'Card' },
                      { key: 'bank', value: 'Bank Transfer' },
                    ]
                      .filter((method) => settingsData.payments[method.key])
                      .map((method) => (
                        <option key={method.key} value={method.value}>
                          {method.value}
                        </option>
                      ))}
                  </select>
                </label>

                <p className="settings-help-text">
                  Disabling a method removes it from the configured checkout options.
                  Actual payment processing and provider connections will be implemented
                  with the backend.
                </p>
              </>
            )}

            {settingsSection === 'Tax & Receipts' && (
              <>
                <div className="settings-section-heading">
                  <div className="settings-heading-icon">
                    <ReceiptText size={19} />
                  </div>
                  <div>
                    <h3>Tax & Receipts</h3>
                    <p>Configure tax display and receipt numbering preferences.</p>
                  </div>
                </div>

                <div className="settings-toggle-row">
                  <div>
                    <strong>Enable tax calculations</strong>
                    <span>Apply the configured tax rate to sales calculations.</span>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      checked={settingsData.tax.enabled}
                      onChange={(event) =>
                        updateSettings('tax', 'enabled', event.target.checked)
                      }
                    />
                    <span></span>
                  </label>
                </div>

                <div className="settings-fields-grid">
                  <label className="settings-field">
                    <span>Tax name</span>
                    <input
                      type="text"
                      value={settingsData.tax.name}
                      onChange={(event) =>
                        updateSettings('tax', 'name', event.target.value)
                      }
                      placeholder="e.g. VAT"
                    />
                  </label>

                  <label className="settings-field">
                    <span>Tax rate (%)</span>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={settingsData.tax.rate}
                      onChange={(event) =>
                        updateSettings('tax', 'rate', event.target.value)
                      }
                    />
                  </label>

                  <label className="settings-field">
                    <span>Receipt prefix</span>
                    <input
                      type="text"
                      maxLength="8"
                      value={settingsData.tax.receiptPrefix}
                      onChange={(event) =>
                        updateSettings(
                          'tax',
                          'receiptPrefix',
                          event.target.value.toUpperCase()
                        )
                      }
                      placeholder="HS"
                    />
                  </label>

                  <label className="settings-field">
                    <span>Next receipt number</span>
                    <input
                      type="number"
                      min="1"
                      value={settingsData.tax.nextReceiptNumber}
                      onChange={(event) =>
                        updateSettings(
                          'tax',
                          'nextReceiptNumber',
                          event.target.value
                        )
                      }
                    />
                  </label>
                </div>

                <div className="settings-choice-group">
                  <strong>Tax pricing behaviour</strong>

                  <label className="settings-radio-option">
                    <input
                      type="radio"
                      name="tax-inclusive"
                      checked={settingsData.tax.inclusive}
                      onChange={() =>
                        updateSettings('tax', 'inclusive', true)
                      }
                    />
                    <span>
                      <strong>Tax inclusive</strong>
                      <small>Product prices already include tax.</small>
                    </span>
                  </label>

                  <label className="settings-radio-option">
                    <input
                      type="radio"
                      name="tax-inclusive"
                      checked={!settingsData.tax.inclusive}
                      onChange={() =>
                        updateSettings('tax', 'inclusive', false)
                      }
                    />
                    <span>
                      <strong>Tax exclusive</strong>
                      <small>Tax is added to the product price.</small>
                    </span>
                  </label>
                </div>

                <div className="settings-checkbox-list">
                  <label>
                    <input
                      type="checkbox"
                      checked={settingsData.tax.showBusinessAddress}
                      onChange={(event) =>
                        updateSettings(
                          'tax',
                          'showBusinessAddress',
                          event.target.checked
                        )
                      }
                    />
                    Show business address on receipts
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      checked={settingsData.tax.showTaxNumber}
                      onChange={(event) =>
                        updateSettings(
                          'tax',
                          'showTaxNumber',
                          event.target.checked
                        )
                      }
                    />
                    Show tax number on receipts
                  </label>
                </div>
              </>
            )}

            {settingsSection === 'General Preferences' && (
              <>
                <div className="settings-section-heading">
                  <div className="settings-heading-icon">
                    <Settings size={19} />
                  </div>
                  <div>
                    <h3>General Preferences</h3>
                    <p>Set the default regional and notification preferences.</p>
                  </div>
                </div>

                <div className="settings-fields-grid">
                  <label className="settings-field">
                    <span>Currency</span>
                    <select
                      value={settingsData.preferences.currency}
                      onChange={(event) =>
                        updateSettings('preferences', 'currency', event.target.value)
                      }
                    >
                      <option value="KES">KES - Kenyan Shilling</option>
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="UGX">UGX - Ugandan Shilling</option>
                      <option value="TZS">TZS - Tanzanian Shilling</option>
                    </select>
                  </label>

                  <label className="settings-field">
                    <span>Timezone</span>
                    <select
                      value={settingsData.preferences.timezone}
                      onChange={(event) =>
                        updateSettings('preferences', 'timezone', event.target.value)
                      }
                    >
                      <option value="Africa/Nairobi">East Africa Time - Nairobi</option>
                      <option value="Africa/Kampala">East Africa Time - Kampala</option>
                      <option value="Africa/Dar_es_Salaam">East Africa Time - Dar es Salaam</option>
                      <option value="Europe/London">Greenwich Mean Time - London</option>
                      <option value="America/New_York">Eastern Time - New York</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </label>

                  <label className="settings-field">
                    <span>Language</span>
                    <select
                      value={settingsData.preferences.language}
                      onChange={(event) =>
                        updateSettings('preferences', 'language', event.target.value)
                      }
                    >
                      <option value="English">English</option>
                      <option value="Swahili">Kiswahili</option>
                    </select>
                  </label>

                  <label className="settings-field">
                    <span>Date format</span>
                    <select
                      value={settingsData.preferences.dateFormat}
                      onChange={(event) =>
                        updateSettings('preferences', 'dateFormat', event.target.value)
                      }
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </label>
                </div>

                <div className="settings-checkbox-list settings-preferences-list">
                  <label>
                    <input
                      type="checkbox"
                      checked={settingsData.preferences.lowStockAlert}
                      onChange={(event) =>
                        updateSettings(
                          'preferences',
                          'lowStockAlert',
                          event.target.checked
                        )
                      }
                    />
                    Enable low-stock alerts
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      checked={settingsData.preferences.emailNotifications}
                      onChange={(event) =>
                        updateSettings(
                          'preferences',
                          'emailNotifications',
                          event.target.checked
                        )
                      }
                    />
                    Enable email notification preferences
                  </label>
                </div>
              </>
            )}


            {/* HESABU_BRANCH_TEAM_UI */}

            {settingsSection === 'Branches' && (
              <>
                <div className="settings-section-heading">
                  <div className="settings-heading-icon">
                    <Store size={19} />
                  </div>
                  <div>
                    <h3>Branch Management</h3>
                    <p>Manage your business locations and branch contact information.</p>
                  </div>
                </div>

                <div className="branch-summary">
                  <div>
                    <span>Total branches</span>
                    <strong>{settingsData.branches.length}</strong>
                  </div>
                  <div>
                    <span>Active branches</span>
                    <strong>
                      {settingsData.branches.filter(
                        (branch) => branch.status === 'Active'
                      ).length}
                    </strong>
                  </div>
                </div>

                <div className="management-form-card">
                  <h4>Add a new branch</h4>
                  <p>Enter the details of the new business location.</p>

                  <div className="management-fields-grid">
                    <label className="settings-field">
                      <span>Branch name *</span>
                      <input
                        type="text"
                        value={branchForm.name}
                        onChange={(event) =>
                          setBranchForm({
                            ...branchForm,
                            name: event.target.value,
                          })
                        }
                        placeholder="e.g. Westlands Branch"
                      />
                    </label>

                    <label className="settings-field">
                      <span>Location *</span>
                      <input
                        type="text"
                        value={branchForm.location}
                        onChange={(event) =>
                          setBranchForm({
                            ...branchForm,
                            location: event.target.value,
                          })
                        }
                        placeholder="e.g. Westlands, Nairobi"
                      />
                    </label>

                    <label className="settings-field">
                      <span>Branch phone</span>
                      <input
                        type="tel"
                        value={branchForm.phone}
                        onChange={(event) =>
                          setBranchForm({
                            ...branchForm,
                            phone: event.target.value,
                          })
                        }
                        placeholder="+254 700 000 000"
                      />
                    </label>
                  </div>

                  <button
                    type="button"
                    className="button-primary management-add-button"
                    onClick={() =>
                      addBusinessBranch({ preventDefault() {} })
                    }
                  >
                    <Plus size={15} />
                    Add branch
                  </button>
                </div>

                <div className="management-list-heading">
                  <h4>Your branches</h4>
                  <span>{settingsData.branches.length} locations</span>
                </div>

                <div className="branch-list">
                  {settingsData.branches.map((branch) => (
                    <div className="branch-item" key={branch.id}>
                      <div className="branch-item-icon">
                        <Store size={19} />
                      </div>

                      <div className="branch-item-details">
                        <strong>{branch.name}</strong>
                        <span>{branch.location}</span>
                        <span>{branch.phone || 'No phone number provided'}</span>
                      </div>

                      <span
                        className={`management-status ${
                          branch.status === 'Active' ? 'active' : 'inactive'
                        }`}
                      >
                        {branch.status}
                      </span>

                      <button
                        type="button"
                        className="management-remove-button"
                        onClick={() => removeBusinessBranch(branch.id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}

            {settingsSection === 'Team & Permissions' && (
              <>
                <div className="settings-section-heading">
                  <div className="settings-heading-icon">
                    <Users size={19} />
                  </div>
                  <div>
                    <h3>Team & Permissions</h3>
                    <p>Manage staff members and assign their business roles.</p>
                  </div>
                </div>

                <div className="branch-summary">
                  <div>
                    <span>Total team members</span>
                    <strong>{settingsData.team.length}</strong>
                  </div>
                  <div>
                    <span>Active members</span>
                    <strong>
                      {settingsData.team.filter(
                        (member) => member.status === 'Active'
                      ).length}
                    </strong>
                  </div>
                </div>

                <div className="management-form-card">
                  <h4>Add a team member</h4>
                  <p>Register a staff member and assign their initial role.</p>

                  <div className="management-fields-grid">
                    <label className="settings-field">
                      <span>Full name *</span>
                      <input
                        type="text"
                        value={teamForm.name}
                        onChange={(event) =>
                          setTeamForm({
                            ...teamForm,
                            name: event.target.value,
                          })
                        }
                        placeholder="Enter staff member's name"
                      />
                    </label>

                    <label className="settings-field">
                      <span>Email address *</span>
                      <input
                        type="email"
                        value={teamForm.email}
                        onChange={(event) =>
                          setTeamForm({
                            ...teamForm,
                            email: event.target.value,
                          })
                        }
                        placeholder="staff@example.com"
                      />
                    </label>

                    <label className="settings-field">
                      <span>Business role</span>
                      <select
                        value={teamForm.role}
                        onChange={(event) =>
                          setTeamForm({
                            ...teamForm,
                            role: event.target.value,
                          })
                        }
                      >
                        <option value="Manager">Manager</option>
                        <option value="Supervisor">Supervisor</option>
                        <option value="Cashier">Cashier</option>
                        <option value="Accountant">Accountant</option>
                        <option value="Inventory Clerk">Inventory Clerk</option>
                      </select>
                    </label>
                  </div>

                  <button
                    type="button"
                    className="button-primary management-add-button"
                    onClick={() =>
                      addTeamMember({ preventDefault() {} })
                    }
                  >
                    <Plus size={15} />
                    Add team member
                  </button>
                </div>

                <div className="management-list-heading">
                  <h4>Team members</h4>
                  <span>{settingsData.team.length} members</span>
                </div>

                <div className="team-list">
                  {settingsData.team.map((member) => (
                    <div className="team-item" key={member.id}>
                      <div className="team-avatar">
                        {member.name
                          .split(' ')
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join('')
                          .toUpperCase()}
                      </div>

                      <div className="team-member-details">
                        <strong>{member.name}</strong>
                        <span>{member.email}</span>
                      </div>

                      <label className="team-role-field">
                        <span>Role</span>
                        <select
                          value={member.role}
                          disabled={member.role === 'Owner'}
                          onChange={(event) =>
                            updateTeamMemberRole(
                              member.id,
                              event.target.value
                            )
                          }
                        >
                          <option value="Owner">Owner</option>
                          <option value="Manager">Manager</option>
                          <option value="Supervisor">Supervisor</option>
                          <option value="Cashier">Cashier</option>
                          <option value="Accountant">Accountant</option>
                          <option value="Inventory Clerk">Inventory Clerk</option>
                        </select>
                      </label>

                      <span
                        className={`management-status ${
                          member.status === 'Active' ? 'active' : 'inactive'
                        }`}
                      >
                        {member.status}
                      </span>

                      <div className="team-actions">
                        {member.role !== 'Owner' && (
                          <>
                            <button
                              type="button"
                              className="management-secondary-button"
                              onClick={() =>
                                toggleTeamMemberStatus(member.id)
                              }
                            >
                              {member.status === 'Active'
                                ? 'Deactivate'
                                : 'Activate'}
                            </button>

                            <button
                              type="button"
                              className="management-remove-button"
                              onClick={() => removeTeamMember(member.id)}
                            >
                              Remove
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="team-permissions-note">
                  <strong>About team roles</strong>
                  <p>
                    Roles are currently stored as configuration preferences.
                    Actual access restrictions, staff invitations and login
                    accounts will be enforced when we implement the backend.
                  </p>
                </div>
              </>
            )}

            {/* END HESABU_BRANCH_TEAM_UI */}
            <div className="settings-form-footer">
              <span>Remember to save your changes before leaving this page.</span>
              <button className="button-primary" type="submit">
                Save changes
              </button>
            </div>
          </form>
        </div>
      </section>
    )
  }
  // END HESABU_SETTINGS_PAGE
  // HESABU_SUBSCRIPTION_PAGE

  if (page === 'Subscription & Billing') {
    const formatCurrency = (amount) =>
      new Intl.NumberFormat('en-KE', {
        style: 'currency',
        currency: 'KES',
        maximumFractionDigits: 0,
      }).format(amount)

    if (pendingSubscription) {
      const checkoutSubtotal = pendingSubscription.price
      const checkoutVat =
        checkoutSubtotal === 0 ? 0 : Math.round(checkoutSubtotal * 0.16)
      const checkoutTotal = checkoutSubtotal + checkoutVat

      return (
        <section className="module-page subscription-page">
          <div className="module-toolbar subscription-toolbar">
            <div>
              <span className="subscription-eyebrow">SECURE CHECKOUT DEMONSTRATION</span>
              <h2>Review your subscription</h2>
              <p>Confirm your plan and billing details before continuing.</p>
            </div>
            <span className="subscription-demo-label">
              <span className="subscription-demo-dot" />
              Demonstration checkout
            </span>
          </div>

          <button
            type="button"
            className="subscription-checkout-back"
            onClick={() => {
              setPendingSubscription(null)
              setCheckoutError('')
            }}
          >
            <ArrowRight size={15} />
            Back to subscription plans
          </button>

          {checkoutError && (
            <div className="subscription-checkout-error" role="alert">
              {checkoutError}
            </div>
          )}

          <div className="subscription-checkout-grid">
            <div className="panel subscription-checkout-form">
              <div className="subscription-checkout-heading">
                <h3>Billing information</h3>
                <p>Enter the business details for this subscription.</p>
              </div>

              <div className="subscription-checkout-fields">
                <label>
                  Business name <span>*</span>
                  <input
                    type="text"
                    value={checkoutBillingDetails.businessName}
                    onChange={(event) =>
                      setCheckoutBillingDetails({
                        ...checkoutBillingDetails,
                        businessName: event.target.value,
                      })
                    }
                    placeholder="Enter your registered business name"
                  />
                </label>

                <label>
                  Billing email <span>*</span>
                  <input
                    type="email"
                    value={checkoutBillingDetails.billingEmail}
                    onChange={(event) =>
                      setCheckoutBillingDetails({
                        ...checkoutBillingDetails,
                        billingEmail: event.target.value,
                      })
                    }
                    placeholder="billing@example.com"
                  />
                </label>

                <label>
                  Phone number <span>*</span>
                  <input
                    type="tel"
                    value={checkoutBillingDetails.phone}
                    onChange={(event) =>
                      setCheckoutBillingDetails({
                        ...checkoutBillingDetails,
                        phone: event.target.value,
                      })
                    }
                    placeholder="e.g. 0712345678"
                  />
                </label>

                <label>
                  Business address
                  <input
                    type="text"
                    value={checkoutBillingDetails.address}
                    onChange={(event) =>
                      setCheckoutBillingDetails({
                        ...checkoutBillingDetails,
                        address: event.target.value,
                      })
                    }
                    placeholder="Town, county or street address"
                  />
                </label>

                <label>
                  KRA PIN <small>(Optional)</small>
                  <input
                    type="text"
                    value={checkoutBillingDetails.kraPin}
                    onChange={(event) =>
                      setCheckoutBillingDetails({
                        ...checkoutBillingDetails,
                        kraPin: event.target.value,
                      })
                    }
                    placeholder="Enter KRA PIN"
                  />
                </label>
              </div>

              {checkoutSubtotal > 0 && (
                <div className="subscription-checkout-payment">
                  <h3>Payment method</h3>
                  <p>Choose your preferred subscription payment method.</p>

                  <div className="subscription-checkout-methods">
                    <label className={checkoutPaymentMethod === 'M-Pesa' ? 'selected' : ''}>
                      <input
                        type="radio"
                        name="subscription-checkout-payment"
                        value="M-Pesa"
                        checked={checkoutPaymentMethod === 'M-Pesa'}
                        onChange={() => setCheckoutPaymentMethod('M-Pesa')}
                      />
                      <Smartphone size={19} />
                      <span>M-Pesa</span>
                    </label>

                    <label className={checkoutPaymentMethod === 'Card' ? 'selected' : ''}>
                      <input
                        type="radio"
                        name="subscription-checkout-payment"
                        value="Card"
                        checked={checkoutPaymentMethod === 'Card'}
                        onChange={() => setCheckoutPaymentMethod('Card')}
                      />
                      <CreditCard size={19} />
                      <span>Card</span>
                    </label>
                  </div>

                  <p className="subscription-checkout-hint">
                    Actual payment processing will be connected through the backend.
                    Do not enter card details in this demonstration.
                  </p>
                </div>
              )}
            </div>

            <aside className="panel subscription-checkout-summary">
              <h3>Order summary</h3>

              <div className="subscription-checkout-plan">
                <div>
                  <span>Selected plan</span>
                  <strong>{pendingSubscription.plan}</strong>
                </div>
                <span>{pendingSubscription.billingCycle}</span>
              </div>

              <div className="subscription-checkout-line">
                <span>Plan and additional capacity</span>
                <strong>{formatCurrency(checkoutSubtotal)}</strong>
              </div>

              {pendingSubscription.additionalBranches > 0 && (
                <div className="subscription-checkout-line">
                  <span>Additional branches</span>
                  <strong>{pendingSubscription.additionalBranches}</strong>
                </div>
              )}

              {pendingSubscription.additionalUsers > 0 && (
                <div className="subscription-checkout-line">
                  <span>Additional users</span>
                  <strong>{pendingSubscription.additionalUsers}</strong>
                </div>
              )}

              <div className="subscription-checkout-line">
                <span>Subtotal</span>
                <strong>{formatCurrency(checkoutSubtotal)}</strong>
              </div>

              <div className="subscription-checkout-line">
                <span>Illustrative VAT (16%)</span>
                <strong>{formatCurrency(checkoutVat)}</strong>
              </div>

              <div className="subscription-checkout-total">
                <span>Total payable in a real checkout</span>
                <strong>{formatCurrency(checkoutTotal)}</strong>
              </div>

              <p className="subscription-checkout-tax-note">
                The 16% VAT rate is illustrative for this prototype. Actual tax
                treatment and applicable rates must be confirmed before launch.
                No payment is collected here.
              </p>

              <button
                type="button"
                className="button-primary subscription-checkout-submit"
                onClick={completeSubscriptionCheckout}
              >
                {checkoutSubtotal === 0
                  ? 'Simulate Free plan activation'
                  : 'Simulate successful payment'}
              </button>

              {checkoutSubtotal > 0 && (
                <button
                  type="button"
                  className="subscription-checkout-fail"
                  onClick={simulateSubscriptionPaymentFailure}
                >
                  Simulate failed payment
                </button>
              )}

              <p className="subscription-checkout-disclaimer">
                Demonstration only. No real M-Pesa or card transaction takes place.
              </p>
            </aside>
          </div>
        </section>
      )
    }

    return (
      <section className="module-page subscription-page">
        <div className="module-toolbar subscription-toolbar">
          <div>
            <span className="subscription-eyebrow">ACCOUNT MANAGEMENT</span>
            <h2>Subscription & Billing</h2>
            <p>Manage your HESABU plan, payments and billing history.</p>
          </div>
          <div className="subscription-demo-label">
            <span className="subscription-demo-dot" />
            Demonstration account
          </div>
        </div>

        {subscriptionNotice && (
          <div className="subscription-notice" role="status">
            <span>{subscriptionNotice}</span>
            <button
              type="button"
              onClick={() => setSubscriptionNotice('')}
              aria-label="Dismiss notification"
            >
              <X size={17} />
            </button>
          </div>
        )}

        <div className="subscription-current-card">
          <div className="subscription-current-main">
            <div className="subscription-current-heading">
              <div className="subscription-icon-box">
                <CreditCard size={22} />
              </div>
              <div>
                <span className="subscription-label">CURRENT PLAN</span>
                <h3>{subscriptionData.plan}</h3>
              </div>
              <span className="subscription-status">
                {subscriptionData.cancelAtPeriodEnd
                  ? 'Cancellation scheduled'
                  : subscriptionData.status}
              </span>
            </div>

            <div className="subscription-price">
              <strong>
                {formatCurrency(subscriptionData.price)}
                {subscriptionData.billingCycle === 'Annually' ? ' / year' : ' / month'}
              </strong>
            </div>

            <p className="subscription-current-description">
              Your business is currently using the {subscriptionData.plan} plan.
              {subscriptionData.cancelAtPeriodEnd
                ? ' Your plan is scheduled to end on the renewal date.'
                : ' Your subscription is set to renew automatically.'}
            </p>
          </div>

          <div className="subscription-current-details">
            <div className="subscription-detail">
              <CalendarDays size={18} />
              <div>
                <span>Next renewal date</span>
                <strong>{subscriptionData.renewalDate}</strong>
              </div>
            </div>
            <div className="subscription-detail">
              <Banknote size={18} />
              <div>
                <span>Billing cycle</span>
                <strong>{subscriptionData.billingCycle}</strong>
              </div>
            </div>
            <div className="subscription-detail">
              <CreditCard size={18} />
              <div>
                <span>Payment method</span>
                <strong>{subscriptionData.paymentMethod}</strong>
              </div>
            </div>

            {subscriptionData.cancelAtPeriodEnd ? (
              <button
                type="button"
                className="button-primary subscription-renew-button"
                onClick={resumeSubscription}
              >
                Resume subscription
              </button>
            ) : (
              <button
                type="button"
                className="subscription-cancel-button"
                onClick={cancelSubscription}
              >
                Cancel subscription
              </button>
            )}
          </div>
        </div>

        <div className="subscription-section-heading">
          <div>
            <h3>Choose a plan</h3>
            <p>Find the right tools and capacity for your business.</p>
          </div>
          <span>All prices are illustrative demo prices.</span>
        </div>

        <div className="subscription-billing-cycle">
          <span className="subscription-billing-label">Billing frequency</span>
          <div className="subscription-cycle-options">
            <button
              type="button"
              className={selectedBillingCycle === 'Monthly' ? 'subscription-cycle-active' : ''}
              onClick={() => setSelectedBillingCycle('Monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={selectedBillingCycle === 'Annually' ? 'subscription-cycle-active' : ''}
              onClick={() => setSelectedBillingCycle('Annually')}
            >
              Annually <span>Pay for 10 months, get 12</span>
            </button>
          </div>
        </div>

        <div className="subscription-trial-note">
          <strong>30-day free trial</strong>
          <span>Explore the paid features before choosing a subscription. Trial activation and terms will be confirmed during account setup.</span>
        </div>

        <div className="subscription-plans-grid">
          {subscriptionPlans.map((plan) => {
            const isCurrentPlan = plan.name === subscriptionData.plan

            return (
              <article
                className={`subscription-plan-card ${
                  plan.name === 'Professional' ? 'subscription-plan-featured' : ''
                }`}
                key={plan.name}
              >
                {plan.name === 'Professional' && (
                  <span className="subscription-popular-label">
                    MOST POPULAR
                  </span>
                )}

                <div className="subscription-plan-heading">
                  <h4>{plan.name}</h4>
                  <p>{plan.description}</p>
                </div>

                <div className="subscription-plan-price">
                  <strong>
                    {plan.enterprisePrice ? 'From ' : ''}
                    {formatCurrency(
                      selectedBillingCycle === 'Annually'
                        ? plan.annualPrice
                        : plan.monthlyPrice
                    )}
                  </strong>
                  <span>/ {selectedBillingCycle === 'Annually' ? 'year' : 'month'}</span>
                </div>

                <div className="subscription-plan-divider" />

                <span className="subscription-features-label">
                  PLAN FEATURES
                </span>

                <ul className="subscription-feature-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span className="subscription-feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={
                    isCurrentPlan
                      ? 'subscription-plan-current-button'
                      : 'button-primary subscription-plan-button'
                  }
                  disabled={isCurrentPlan}
                  onClick={() =>
                    selectSubscriptionPlan({
                      ...plan,
                      price:
                        selectedBillingCycle === 'Annually'
                          ? plan.annualPrice
                          : plan.monthlyPrice,
                    })
                  }
                >
                  {isCurrentPlan ? 'Current plan' : `Choose ${plan.name}`}
                </button>
              </article>
            )
          })}
        </div>

        <section className="subscription-panel subscription-addons-panel">
          <div className="subscription-panel-heading">
            <div className="subscription-panel-icon">
              <Store size={19} />
            </div>
            <div>
              <h3>Additional business capacity</h3>
              <p>Add branches and users to this business subscription.</p>
            </div>
          </div>

          <div className="subscription-addon-row">
            <div>
              <strong>Additional branches</strong>
              <span>Beyond the branches included in your selected plan.</span>
              <small>
                {formatCurrency(selectedBillingCycle === 'Annually' ? 10000 : 1000)}
                {' / '}
                {selectedBillingCycle === 'Annually' ? 'branch / year' : 'branch / month'}
              </small>
            </div>
            <input
              type="number"
              min="0"
              step="1"
              value={additionalBranches}
              onChange={(event) =>
                setAdditionalBranches(Math.max(0, Number(event.target.value) || 0))
              }
              aria-label="Number of additional branches"
            />
          </div>

          <div className="subscription-addon-row">
            <div>
              <strong>Additional users</strong>
              <span>Extra staff accounts for this business.</span>
              <small>
                {formatCurrency(selectedBillingCycle === 'Annually' ? 2000 : 200)}
                {' / '}
                {selectedBillingCycle === 'Annually' ? 'user / year' : 'user / month'}
              </small>
            </div>
            <input
              type="number"
              min="0"
              step="1"
              value={additionalUsers}
              onChange={(event) =>
                setAdditionalUsers(Math.max(0, Number(event.target.value) || 0))
              }
              aria-label="Number of additional users"
            />
          </div>

          <div className="subscription-addon-total">
            <span>Estimated additional capacity cost</span>
            <strong>
              {formatCurrency(
                subscriptionData.plan === 'Free'
                  ? 0
                  : additionalBranches *
                      (selectedBillingCycle === 'Annually' ? 10000 : 1000) +
                    additionalUsers *
                      (selectedBillingCycle === 'Annually' ? 2000 : 200)
              )}
              {' / '}
              {selectedBillingCycle === 'Annually' ? 'year' : 'month'}
            </strong>
          </div>

          <button
            type="button"
            className="button-primary subscription-addon-save"
            onClick={saveSubscriptionAddons}
          >
            Save capacity changes
          </button>
        </section>

        <p className="subscription-vat-note">
          All displayed subscription prices are exclusive of VAT. Applicable taxes will be calculated and shown separately on the invoice.
        </p>

        <div className="subscription-lower-grid">
          <section className="subscription-panel">
            <div className="subscription-panel-heading">
              <div className="subscription-panel-icon">
                <CreditCard size={19} />
              </div>
              <div>
                <h3>Payment method</h3>
                <p>Choose your preferred billing method.</p>
              </div>
            </div>

            <label className="subscription-payment-label" htmlFor="billing-payment-method">
              Preferred payment method
            </label>
            <select
              id="billing-payment-method"
              className="subscription-payment-select"
              value={billingPaymentMethod}
              onChange={(event) => setBillingPaymentMethod(event.target.value)}
            >
              <option value="M-Pesa">M-Pesa</option>
              <option value="Card">Credit / Debit card</option>

            </select>

            <button
              type="button"
              className="button-primary subscription-save-payment"
              onClick={updateBillingPaymentMethod}
            >
              Save payment preference
            </button>

            <p className="subscription-payment-note">
              Actual payment processing and payment-provider connections will
              be implemented in the backend.
            </p>
          </section>

          <section className="subscription-panel subscription-renewal-panel">
            <div className="subscription-panel-heading">
              <div className="subscription-panel-icon">
                <CalendarDays size={19} />
              </div>
              <div>
                <h3>Subscription management</h3>
                <p>Keep track of your subscription status.</p>
              </div>
            </div>

            <div className="subscription-management-row">
              <span>Current plan</span>
              <strong>{subscriptionData.plan}</strong>
            </div>
            <div className="subscription-management-row">
              <span>Billing amount</span>
              <strong>
                {formatCurrency(subscriptionData.price)}
                {subscriptionData.billingCycle === 'Annually' ? ' / year' : ' / month'}
              </strong>
            </div>
            <div className="subscription-management-row">
              <span>Renewal date</span>
              <strong>{subscriptionData.renewalDate}</strong>
            </div>
            <div className="subscription-management-row">
              <span>Renewal status</span>
              <strong>
                {subscriptionData.cancelAtPeriodEnd
                  ? 'Scheduled to end'
                  : 'Active'}
              </strong>
            </div>
          </section>
        </div>

        <section className="subscription-panel subscription-history-panel">
          <div className="subscription-panel-heading subscription-history-heading">
            <div>
              <h3>Billing history</h3>
              <p>Review your previous subscription invoices.</p>
            </div>
            <span className="subscription-history-count">
              {subscriptionData.billingHistory.length} invoices
            </span>
          </div>

          {subscriptionData.billingHistory.length > 0 ? (
            <div className="subscription-table-wrapper">
              <table className="subscription-table">
                <thead>
                  <tr>
                    <th>INVOICE</th>
                    <th>DATE</th>
                    <th>DESCRIPTION</th>
                    <th>AMOUNT</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptionData.billingHistory.map((invoice) => (
                    <tr key={invoice.id}>
                      <td className="subscription-invoice-id">
                        {invoice.id}
                      </td>
                      <td>{invoice.date}</td>
                      <td>{invoice.description}</td>
                      <td className="subscription-invoice-amount">
                        {formatCurrency(invoice.amount)}
                      </td>
                      <td>
                        <span className="subscription-invoice-status">
                          {invoice.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="subscription-download-button"
                          onClick={() => downloadBillingInvoice(invoice)}
                          aria-label={`Download invoice ${invoice.id}`}
                        >
                          <Download size={16} />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="subscription-empty-history">
              No billing history is available yet.
            </div>
          )}
        </section>

        <div className="subscription-disclaimer">
          <strong>Demonstration environment</strong>
          <p>
            HESABU subscription plans, prices and invoices shown here are sample
            data for frontend testing. Selecting a plan or payment method does
            not charge money. Real billing, invoices, M-Pesa integration and
            subscription enforcement will be connected through the backend.
          </p>
        </div>
      </section>
    )
  }

  // END HESABU_SUBSCRIPTION_PAGE

  if (page === 'Help Centre') {
    return <HelpCentrePage />
  }



  if (page === 'Platform Administration') {
    return <PlatformAdminPage />
  }
  const data = modules[page] || modules.Inventory

  return (
    <section className="module-page">
      <div className="module-toolbar">
        <div>
          <h2>{page}</h2>
          <p>{data.subtitle}</p>
        </div>
        <button
          className="button-primary"
          onClick={() => alert('This action will be implemented in the next development step.')}
        >
          <Plus size={17} />
          {page === 'Settings' ? 'Configure workspace' : page === 'Reports' ? 'Generate report' : 'Add new'}
        </button>
      </div>

      <div className="module-stats">
        {data.stats.map((stat, index) => (
          <div className="metric-card" key={stat}>
            <div className="metric-top"><span>{stat}</span></div>
            <div className="metric-value">{data.values[index]}</div>
          </div>
        ))}
      </div>

      <div className="panel module-table-panel">
        <div className="module-section-heading">
          <div>
            <h3>{page === 'Settings' ? 'Workspace configuration' : `All ${page.toLowerCase()}`}</h3>
            <p>Sample information for the frontend prototype.</p>
          </div>
          <input className="module-search" placeholder={`Search ${page.toLowerCase()}...`} />
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>{data.columns.map((column) => <th key={column}>{column}</th>)}</tr>
            </thead>
            <tbody>
              {data.rows.map((row, index) => (
                <tr key={index}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
function HelpCentrePage() {
  const categories = [
    'All',
    'Getting Started',
    'POS & Sales',
    'Inventory',
    'Billing & Subscriptions',
    'Reports & Settings',
  ]

  const articles = [
    {
      id: 1,
      category: 'Getting Started',
      title: 'Getting started with HESABU',
      summary: 'Learn the basic steps for setting up your business workspace.',
      content: 'Start by completing your business profile in Settings. Add your business name, contact details, preferred currency and tax preferences. You can then configure your branches, invite team members and begin adding products.'
    },
    {
      id: 2,
      category: 'Getting Started',
      title: 'Setting up your business profile',
      summary: 'Configure your business information and preferences.',
      content: 'Open Settings and review the Business Profile section. Enter accurate business details, select your preferred currency and configure the information that should appear on your receipts.'
    },
    {
      id: 3,
      category: 'POS & Sales',
      title: 'How to record a new sale',
      summary: 'Follow the checkout process from product selection to payment.',
      content: 'Open Point of Sale, search for or select products, and add them to the cart. Review quantities and totals, choose the payment method, then complete the checkout. Always verify the transaction details before confirming.'
    },
    {
      id: 4,
      category: 'POS & Sales',
      title: 'Understanding payment methods',
      summary: 'Learn about the payment options available at checkout.',
      content: 'The demonstration interface supports cash, M-Pesa, card and bank transfer options. The actual payment processing and provider integrations will be configured through the HESABU backend.'
    },
    {
      id: 5,
      category: 'Inventory',
      title: 'Adding and managing products',
      summary: 'Keep your product catalogue organised and up to date.',
      content: 'Open Inventory to add a product. Enter its name, SKU, selling price and available stock. Use consistent product identifiers to make searching and stock management easier.'
    },
    {
      id: 6,
      category: 'Inventory',
      title: 'Understanding stock adjustments',
      summary: 'Learn why and how inventory quantities are adjusted.',
      content: 'Stock adjustments help record changes caused by damaged goods, stock counts, corrections or other operational events. Record a clear reason for each adjustment so that inventory records remain understandable.'
    },
    {
      id: 7,
      category: 'Billing & Subscriptions',
      title: 'Choosing a HESABU subscription',
      summary: 'Understand the Free, Starter, Professional and Enterprise plans.',
      content: 'Visit Subscription & Billing to compare available plans, billing cycles and additional branch or user charges. Review the plan details before selecting a subscription.'
    },
    {
      id: 8,
      category: 'Billing & Subscriptions',
      title: 'Understanding invoices and billing',
      summary: 'Find your billing history and understand subscription charges.',
      content: 'The Subscription & Billing page displays your current plan and sample billing history. This frontend demonstration does not collect payments or generate real tax invoices.'
    },
    {
      id: 9,
      category: 'Reports & Settings',
      title: 'Viewing business reports',
      summary: 'Understand sales, expenses and financial summaries.',
      content: 'Open Reports and choose a reporting period. Review revenue, expenses and the estimated operating result. You can also export the displayed report data as a CSV file.'
    },
    {
      id: 10,
      category: 'Reports & Settings',
      title: 'Managing team members and permissions',
      summary: 'Configure access for people working in your business.',
      content: 'Open Settings and review Team & Permissions. You can manage demonstration team records and assign available roles. Actual access enforcement must be implemented securely by the backend.'
    },
  ]

  const faqs = [
    {
      question: 'Can I use HESABU for different types of businesses?',
      answer: 'HESABU is being designed as a multi-industry platform. Its modules will support different business operations, with industry-specific functionality introduced as development progresses.'
    },
    {
      question: 'Does HESABU process real M-Pesa payments?',
      answer: 'Not in this frontend demonstration. Real payment processing will require backend integration with the selected payment provider.'
    },
    {
      question: 'Can I manage more than one branch?',
      answer: 'The subscription design supports multiple branches under one business subscription. Available branch allowances depend on the selected plan.'
    },
    {
      question: 'Can I export my reports?',
      answer: 'The Reports section includes a CSV export demonstration. Actual data exports will depend on the connected backend records.'
    },
    {
      question: 'Are my business records stored online?',
      answer: 'This current frontend prototype uses sample information and some browser-local settings. Secure online business records will be provided by the backend when it is implemented.'
    },
  ]

  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [expandedArticle, setExpandedArticle] = useState(null)
  const [expandedFaq, setExpandedFaq] = useState(null)
  const [supportForm, setSupportForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [supportSubmitted, setSupportSubmitted] = useState(false)

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === 'All' || article.category === activeCategory

    const searchText = searchTerm.trim().toLowerCase()
    const matchesSearch =
      !searchText ||
      article.title.toLowerCase().includes(searchText) ||
      article.summary.toLowerCase().includes(searchText) ||
      article.content.toLowerCase().includes(searchText) ||
      article.category.toLowerCase().includes(searchText)

    return matchesCategory && matchesSearch
  })

  function updateSupportForm(event) {
    const { name, value } = event.target
    setSupportForm((current) => ({
      ...current,
      [name]: value,
    }))
    setSupportSubmitted(false)
  }

  function submitSupportForm(event) {
    event.preventDefault()
    setSupportSubmitted(true)
    setSupportForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  return (
    <section className="module-page help-centre-page">
      <div className="help-hero">
        <div className="help-hero-content">
          <span className="help-eyebrow">HESABU SUPPORT</span>
          <h2>How can we help you?</h2>
          <p>
            Find answers, learn how to use HESABU and get guidance
            on managing your business.
          </p>

          <div className="help-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search articles, topics and questions..."
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value)
                setExpandedArticle(null)
              }}
              aria-label="Search help articles"
            />
            {searchTerm && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchTerm('')}
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>

        <div className="help-hero-icon">
          <Headphones size={65} strokeWidth={1.2} />
        </div>
      </div>

      <div className="help-category-section">
        <div className="help-section-heading">
          <div>
            <h3>Browse help topics</h3>
            <p>Explore guides organised by business activity.</p>
          </div>
        </div>

        <div className="help-category-list">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`help-category-button ${
                activeCategory === category ? 'active' : ''
              }`}
              onClick={() => {
                setActiveCategory(category)
                setExpandedArticle(null)
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="help-content-grid">
        <div className="help-articles-column">
          <div className="help-section-heading">
            <div>
              <h3>Help articles</h3>
              <p>
                {filteredArticles.length} article
                {filteredArticles.length === 1 ? '' : 's'} found
              </p>
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="help-no-results">
              <Search size={28} />
              <strong>No matching articles found</strong>
              <p>Try another search term or choose a different category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('')
                  setActiveCategory('All')
                }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="help-article-list">
              {filteredArticles.map((article) => (
                <article className="help-article-card" key={article.id}>
                  <button
                    type="button"
                    className="help-article-trigger"
                    aria-expanded={expandedArticle === article.id}
                    onClick={() =>
                      setExpandedArticle((current) =>
                        current === article.id ? null : article.id
                      )
                    }
                  >
                    <span className="help-article-icon">
                      <BookOpen size={19} />
                    </span>
                    <span className="help-article-copy">
                      <small>{article.category}</small>
                      <strong>{article.title}</strong>
                      <span>{article.summary}</span>
                    </span>
                    <ChevronDown
                      className={
                        expandedArticle === article.id ? 'rotated' : ''
                      }
                      size={19}
                    />
                  </button>

                  {expandedArticle === article.id && (
                    <div className="help-article-content">
                      <p>{article.content}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="help-faq-column">
          <div className="help-section-heading">
            <div>
              <h3>Frequently asked questions</h3>
              <p>Quick answers to common questions.</p>
            </div>
          </div>

          <div className="help-faq-list">
            {faqs.map((faq, index) => (
              <div className="help-faq-item" key={index}>
                <button
                  type="button"
                  aria-expanded={expandedFaq === index}
                  onClick={() =>
                    setExpandedFaq((current) =>
                      current === index ? null : index
                    )
                  }
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={17}
                    className={expandedFaq === index ? 'rotated' : ''}
                  />
                </button>

                {expandedFaq === index && (
                  <p>{faq.answer}</p>
                )}
              </div>
            ))}
          </div>

          <div className="help-contact-card">
            <div className="help-contact-icon">
              <MessageCircle size={21} />
            </div>
            <strong>Still need assistance?</strong>
            <p>
              Send us a support request and provide details about
              the issue you are experiencing.
            </p>
            <a href="#help-contact-form">Contact support</a>
          </div>
        </aside>
      </div>

      <div className="help-support-section" id="help-contact-form">
        <div className="help-support-heading">
          <div className="help-support-icon">
            <Send size={22} />
          </div>
          <div>
            <h3>Contact support</h3>
            <p>Tell us how we can assist you.</p>
          </div>
        </div>

        {supportSubmitted && (
          <div className="help-support-success" role="status">
            <CircleHelp size={20} />
            <div>
              <strong>Demo request submitted successfully.</strong>
              <p>
                Your form was validated, but no message was sent.
                Support submission will be connected to the backend later.
              </p>
            </div>
          </div>
        )}

        <form
          className="help-support-form"
          onSubmit={submitSupportForm}
        >
          <div className="help-form-grid">
            <label>
              Your name
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={supportForm.name}
                onChange={updateSupportForm}
                required
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={supportForm.email}
                onChange={updateSupportForm}
                required
              />
            </label>
          </div>

          <label>
            Subject
            <input
              type="text"
              name="subject"
              placeholder="What do you need help with?"
              value={supportForm.subject}
              onChange={updateSupportForm}
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              placeholder="Describe the issue or question in detail..."
              rows={5}
              value={supportForm.message}
              onChange={updateSupportForm}
              required
            />
          </label>

          <div className="help-form-footer">
            <p>
              <CircleHelp size={15} />
              Demonstration only. Messages are not sent or stored.
            </p>
            <button type="submit" className="button-primary">
              <Send size={16} />
              Submit request
            </button>
          </div>
        </form>
      </div>

      <div className="help-demo-notice">
        <strong>HESABU Help Centre — Demonstration</strong>
        <p>
          Articles and answers are sample guidance for the frontend prototype.
          Live support, message delivery and knowledge-base management
          will be implemented through the backend.
        </p>
      </div>
    </section>
  )
}
function PlatformAdminPage() {
  const [section, setSection] = useState('Overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const businesses = [
    { id: 'BUS-001', name: 'Nairobi Fresh Mart', industry: 'Retail', plan: 'Professional', status: 'Active', joined: '04 Dec 2026' },
    { id: 'BUS-002', name: 'Urban Style Boutique', industry: 'Fashion', plan: 'Starter', status: 'Active', joined: '08 Dec 2026' },
    { id: 'BUS-003', name: 'Green Basket Grocers', industry: 'Supermarket', plan: 'Professional', status: 'Trial', joined: '12 Dec 2026' },
    { id: 'BUS-004', name: 'Metro Pharmacy', industry: 'Pharmacy', plan: 'Enterprise', status: 'Active', joined: '15 Dec 2026' },
    { id: 'BUS-005', name: 'Coastal Home Supplies', industry: 'Wholesale', plan: 'Free', status: 'Suspended', joined: '18 Dec 2026' },
  ]

  const platformUsers = [
    { name: 'System Administrator', email: 'admin@hesabu.example', role: 'Platform Admin', status: 'Active' },
    { name: 'Support Officer', email: 'support@hesabu.example', role: 'Support', status: 'Active' },
    { name: 'Finance Officer', email: 'finance@hesabu.example', role: 'Finance', status: 'Active' },
  ]

  const auditLogs = [
    { action: 'Business account registered', actor: 'System', target: 'Nairobi Fresh Mart', date: '22 Dec 2026, 10:42 AM' },
    { action: 'Subscription activated', actor: 'System', target: 'Urban Style Boutique', date: '22 Dec 2026, 09:18 AM' },
    { action: 'Trial account created', actor: 'System', target: 'Green Basket Grocers', date: '21 Dec 2026, 04:35 PM' },
    { action: 'Account status updated', actor: 'Platform Admin', target: 'Coastal Home Supplies', date: '20 Dec 2026, 02:10 PM' },
  ]

  const filteredBusinesses = businesses.filter((business) => {
    const matchesSearch = `${business.name} ${business.id} ${business.industry} ${business.plan}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'All' || business.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const sections = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Business Accounts', icon: Building2 },
    { label: 'Subscriptions', icon: CreditCard },
    { label: 'Platform Users', icon: Users },
    { label: 'Audit Logs', icon: ClipboardList },
  ]

  return (
    <section className="module-page platform-admin-page">
      <div className="platform-admin-heading">
        <div>
          <span className="platform-admin-eyebrow">HESABU CONTROL CENTRE</span>
          <h2>Platform Administration</h2>
          <p>Monitor business accounts, subscriptions and platform activity.</p>
        </div>
        <span className="platform-demo-badge">
          <span />
          Demo environment
        </span>
      </div>

      <div className="platform-admin-notice">
        <ShieldCheck size={19} />
        <p>
          This is a frontend demonstration. Account records and activity below
          are sample data. Real administrator access and permissions will be
          enforced by the backend.
        </p>
      </div>

      <nav className="platform-admin-nav" aria-label="Platform administration sections">
        {sections.map((item) => {
          const Icon = item.icon
          return (
            <button
              type="button"
              key={item.label}
              className={section === item.label ? 'active' : ''}
              onClick={() => {
                setSection(item.label)
                setSearchTerm('')
                setStatusFilter('All')
              }}
            >
              <Icon size={17} />
              {item.label}
            </button>
          )
        })}
      </nav>

      {section === 'Overview' && (
        <>
          <div className="platform-admin-metrics">
            <div className="platform-admin-metric">
              <span>Total businesses</span>
              <strong>248</strong>
              <small><Building2 size={14} /> Registered accounts</small>
            </div>
            <div className="platform-admin-metric">
              <span>Active subscriptions</span>
              <strong>186</strong>
              <small><CreditCard size={14} /> Across all plans</small>
            </div>
            <div className="platform-admin-metric">
              <span>Monthly recurring revenue</span>
              <strong>KES 426,500</strong>
              <small><Activity size={14} /> Illustrative demo figure</small>
            </div>
            <div className="platform-admin-metric">
              <span>Platform users</span>
              <strong>1,492</strong>
              <small><Users size={14} /> Across business accounts</small>
            </div>
          </div>

          <div className="panel platform-admin-panel">
            <div className="platform-admin-panel-heading">
              <div>
                <h3>Recently registered businesses</h3>
                <p>Sample accounts registered on the HESABU platform.</p>
              </div>
              <button type="button" className="platform-text-button" onClick={() => setSection('Business Accounts')}>
                View all accounts <ArrowRight size={15} />
              </button>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>BUSINESS</th>
                    <th>INDUSTRY</th>
                    <th>PLAN</th>
                    <th>STATUS</th>
                    <th>DATE JOINED</th>
                  </tr>
                </thead>
                <tbody>
                  {businesses.slice(0, 4).map((business) => (
                    <tr key={business.id}>
                      <td>
                        <strong>{business.name}</strong>
                        <small className="platform-table-subtext">{business.id}</small>
                      </td>
                      <td>{business.industry}</td>
                      <td>{business.plan}</td>
                      <td><span className={`platform-status platform-status-${business.status.toLowerCase()}`}>{business.status}</span></td>
                      <td>{business.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {section === 'Business Accounts' && (
        <div className="panel platform-admin-panel">
          <div className="platform-admin-panel-heading">
            <div>
              <h3>Business accounts</h3>
              <p>Search and review sample businesses registered on HESABU.</p>
            </div>
            <span className="platform-record-count">{filteredBusinesses.length} accounts</span>
          </div>
          <div className="platform-admin-filters">
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search business, ID or industry..."
              aria-label="Search business accounts"
            />
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter business status">
              <option>All</option>
              <option>Active</option>
              <option>Trial</option>
              <option>Suspended</option>
            </select>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>BUSINESS</th>
                  <th>INDUSTRY</th>
                  <th>SUBSCRIPTION</th>
                  <th>STATUS</th>
                  <th>DATE JOINED</th>
                </tr>
              </thead>
              <tbody>
                {filteredBusinesses.map((business) => (
                  <tr key={business.id}>
                    <td><strong>{business.name}</strong><small className="platform-table-subtext">{business.id}</small></td>
                    <td>{business.industry}</td>
                    <td>{business.plan}</td>
                    <td><span className={`platform-status platform-status-${business.status.toLowerCase()}`}>{business.status}</span></td>
                    <td>{business.joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredBusinesses.length === 0 && (
              <div className="platform-empty-state">
                <Building2 size={24} />
                <strong>No matching business accounts</strong>
                <p>Try changing your search term or status filter.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {section === 'Subscriptions' && (
        <div className="panel platform-admin-panel">
          <div className="platform-admin-panel-heading">
            <div>
              <h3>Subscription monitoring</h3>
              <p>Illustrative distribution of business subscription plans.</p>
            </div>
          </div>
          <div className="platform-plan-list">
            <div><span>Free</span><strong>62 accounts</strong><i><span style={{ width: '25%' }} /></i></div>
            <div><span>Starter</span><strong>74 accounts</strong><i><span style={{ width: '30%' }} /></i></div>
            <div><span>Professional</span><strong>91 accounts</strong><i><span style={{ width: '37%' }} /></i></div>
            <div><span>Enterprise</span><strong>21 accounts</strong><i><span style={{ width: '9%' }} /></i></div>
          </div>
          <p className="platform-admin-footnote">These figures are illustrative and are not connected to live billing records.</p>
        </div>
      )}

      {section === 'Platform Users' && (
        <div className="panel platform-admin-panel">
          <div className="platform-admin-panel-heading">
            <div>
              <h3>Platform staff</h3>
              <p>Sample internal roles for the HESABU operations team.</p>
            </div>
          </div>
          <div className="table-wrapper">
            <table>
              <thead><tr><th>NAME</th><th>EMAIL</th><th>ROLE</th><th>STATUS</th></tr></thead>
              <tbody>
                {platformUsers.map((user) => (
                  <tr key={user.email}>
                    <td><strong>{user.name}</strong></td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td><span className="platform-status platform-status-active">{user.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {section === 'Audit Logs' && (
        <div className="panel platform-admin-panel">
          <div className="platform-admin-panel-heading">
            <div>
              <h3>Platform activity log</h3>
              <p>Sample events for demonstrating administrative audit history.</p>
            </div>
          </div>
          <div className="platform-audit-list">
            {auditLogs.map((log, index) => (
              <div className="platform-audit-item" key={`${log.action}-${index}`}>
                <span className="platform-audit-icon"><Activity size={17} /></span>
                <div><strong>{log.action}</strong><p>{log.actor} · {log.target}</p></div>
                <time>{log.date}</time>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
function MetricCard({ title, value, change, description, icon: Icon, positive }) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span>{title}</span>
        <div className="metric-icon"><Icon size={19} /></div>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-bottom">
        <span className={`metric-change ${positive ? 'change-positive' : 'change-negative'}`}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
        <span>{description}</span>
      </div>
    </div>
  )
}

function PaymentRow({ color, label, amount, percentage }) {
  return (
    <div className="payment-row">
      <div className="payment-label">
        <span className={`payment-dot dot-${color}`} />
        <span>{label}</span>
      </div>
      <strong>{amount}</strong>
      <span className="payment-percentage">{percentage}</span>
    </div>
  )
}

export default App
