import {
  useState,
  type FormEvent,
  type ReactNode
} from 'react'
import {
  LayoutDashboard, Users, GraduationCap, FileText,
  FileCheck, Receipt, Wallet, ChartNoAxesCombined,
  Settings, Search, Bell, Plus, Menu, X,
  ArrowUpRight, Clock, CircleCheck, TrendingUp,
  Building2, ChevronRight
} from 'lucide-react'

type Page =
  | 'Dashboard'
  | 'Customers'
  | 'Courses'
  | 'Proposals'
  | 'Quotations'
  | 'Invoices'
  | 'Receipts'
  | 'Reports'
  | 'Settings'

type Customer = {
  id: number
  company: string
  contact: string
  email: string
  country: string
}

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Customers', icon: Users },
  { name: 'Courses', icon: GraduationCap },
  { name: 'Proposals', icon: FileText },
  { name: 'Quotations', icon: FileCheck },
  { name: 'Invoices', icon: Receipt },
  { name: 'Receipts', icon: Wallet },
  { name: 'Reports', icon: ChartNoAxesCombined },
  { name: 'Settings', icon: Settings }
] as const

const initialCustomers: Customer[] = [
  {
    id: 1,
    company: 'ABC Training Solutions',
    contact: 'John Mathew',
    email: 'john@example.com',
    country: 'Qatar'
  },
  {
    id: 2,
    company: 'Global Healthcare Group',
    contact: 'Sarah Thomas',
    email: 'sarah@example.com',
    country: 'Qatar'
  },
  {
    id: 3,
    company: 'Future Tech Solutions',
    contact: 'David George',
    email: 'david@example.com',
    country: 'Qatar'
  }
]

function App() {
  const [page, setPage] = useState<Page>('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [customers, setCustomers] = useState(initialCustomers)
  const [showCustomerForm, setShowCustomerForm] = useState(false)

  const [company, setCompany] = useState('')
  const [contact, setContact] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('Qatar')

  const selectPage = (name: Page) => {
    setPage(name)
    setSidebarOpen(false)
    setSearch('')
  }

  const addCustomer = (e: React.FormEvent) => {
    e.preventDefault()

    if (!company.trim() || !contact.trim()) return

    setCustomers(old => [
      ...old,
      {
        id: Date.now(),
        company,
        contact,
        email,
        country
      }
    ])

    setCompany('')
    setContact('')
    setEmail('')
    setCountry('Qatar')
    setShowCustomerForm(false)
  }

  const filteredCustomers = customers.filter(customer =>
    `${customer.company} ${customer.contact} ${customer.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const stats = [
    { title: 'Total Proposals', value: '24', note: 'Demo figures', icon: FileText, color: 'blue' },
    { title: 'Total Quotations', value: '18', note: 'Demo figures', icon: FileCheck, color: 'purple' },
    { title: 'Total Invoices', value: '12', note: 'Demo figures', icon: Receipt, color: 'orange' },
    { title: 'Payments Received', value: '09', note: 'Demo figures', icon: Wallet, color: 'green' }
  ]

  const documentPages = ['Proposals', 'Quotations', 'Invoices', 'Receipts']

  return (
    <div className="app-shell">

      {sidebarOpen && (
        <div className="mobile-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-symbol">TA</div>
          <div>
            <h2>TEAM ACADEMY</h2>
            <span>COMMERCIAL SUITE</span>
          </div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                className={`nav-item ${page === item.name ? 'active' : ''}`}
                onClick={() => selectPage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {page === item.name && <ChevronRight size={16} className="nav-arrow" />}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">TA</div>
            <div>
              <strong>Administrator</strong>
              <span>Admin Account</span>
            </div>
          </div>
          <span className="version">Commercial Suite · v1.0</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}>
              <Menu />
            </button>
            <div>
              <div className="breadcrumb">Team Academy / {page}</div>
              <h1>{page}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <div className="currency-tag">QAR <span>⌄</span></div>
            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} />
              <span />
            </button>
            <div className="top-avatar">TA</div>
          </div>
        </header>

        <div className="page-content">

          {page === 'Dashboard' && (
            <>
              <div className="welcome-row">
                <div>
                  <h2>Welcome to Team Academy!</h2>
                  <p>Here's an overview of your commercial operations.</p>
                </div>
                <button className="primary-button" onClick={() => selectPage('Proposals')}>
                  <Plus size={18} /> Create Document
                </button>
              </div>

              <div className="stats-grid">
                {stats.map(item => {
                  const Icon = item.icon
                  return (
                    <div className="stat-card" key={item.title}>
                      <div className={`stat-icon ${item.color}`}>
                        <Icon size={22} />
                      </div>
                      <p>{item.title}</p>
                      <h2>{item.value}</h2>
                      <span className="stat-note">{item.note}</span>
                    </div>
                  )
                })}
              </div>

              <div className="dashboard-grid">
                <section className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Quick Actions</h3>
                      <p>Start a new commercial activity</p>
                    </div>
                  </div>

                  <div className="quick-actions">
                    {documentPages.map((item, index) => {
                      const icons = [FileText, FileCheck, Receipt, Wallet]
                      const Icon = icons[index]
                      return (
                        <button key={item} className="quick-action"
                          onClick={() => selectPage(item as Page)}>
                          <span><Icon size={21} /></span>
                          <strong>New {item.slice(0, -1)}</strong>
                          <ArrowUpRight size={16} className="action-arrow" />
                        </button>
                      )
                    })}
                    <button className="quick-action"
                      onClick={() => selectPage('Customers')}>
                      <span><Users size={21} /></span>
                      <strong>Add Customer</strong>
                      <ArrowUpRight size={16} className="action-arrow" />
                    </button>
                  </div>
                </section>

                <section className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Document Workflow</h3>
                      <p>Commercial process</p>
                    </div>
                  </div>
                  <div className="workflow">
                    {[
                      ['01', 'Commercial Proposal', 'Prepare client proposal'],
                      ['02', 'Quotation', 'Confirm pricing and terms'],
                      ['03', 'Invoice', 'Generate customer invoice'],
                      ['04', 'Payment Receipt', 'Record customer payment']
                    ].map(item => (
                      <div className="workflow-item" key={item[0]}>
                        <span className="workflow-number">{item[0]}</span>
                        <div><strong>{item[1]}</strong><p>{item[2]}</p></div>
                        <ChevronRight size={17} />
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <section className="panel recent-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Customers</h3>
                    <p>Sample records for interface preview</p>
                  </div>
                  <button className="text-button" onClick={() => selectPage('Customers')}>
                    View all <ArrowUpRight size={15} />
                  </button>
                </div>
                <CustomerTable customers={customers.slice(0, 3)} />
              </section>
            </>
          )}

          {page === 'Customers' && (
            <>
              <div className="welcome-row">
                <div>
                  <h2>Customer Management</h2>
                  <p>Manage your corporate clients and customer information.</p>
                </div>
                <button className="primary-button" onClick={() => setShowCustomerForm(true)}>
                  <Plus size={18} /> Add Customer
                </button>
              </div>

              <div className="panel">
                <div className="table-toolbar">
                  <div className="search-box">
                    <Search size={18} />
                    <input
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Search customers..."
                    />
                  </div>
                  <span className="record-count">{filteredCustomers.length} customers</span>
                </div>
                <CustomerTable customers={filteredCustomers} />
              </div>
            </>
          )}

          {documentPages.includes(page) && (
            <>
              <div className="welcome-row">
                <div>
                  <h2>{page} Management</h2>
                  <p>Create, manage and track your {page.toLowerCase()}.</p>
                </div>
                <button className="primary-button" onClick={() => alert('Document creation module will be developed in the next phase.')}>
                  <Plus size={18} /> Create {page.slice(0, -1)}
                </button>
              </div>
              <div className="panel empty-state">
                <div className="empty-icon"><FileText size={30} /></div>
                <h3>No {page.toLowerCase()} yet</h3>
                <p>Your {page.toLowerCase()} will appear here once the document module is connected.</p>
              </div>
            </>
          )}

          {page === 'Courses' && (
            <Placeholder icon={<GraduationCap size={30} />}
              title="Course Catalogue"
              description="Manage Team Academy training courses, durations and commercial prices." />
          )}

          {page === 'Reports' && (
            <Placeholder icon={<TrendingUp size={30} />}
              title="Financial Reports"
              description="Track revenue, collections, outstanding invoices and commercial performance." />
          )}

          {page === 'Settings' && (
            <Placeholder icon={<Building2 size={30} />}
              title="Company Settings"
              description="Configure Team Academy company information, branding, currency and bank details." />
          )}

        </div>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Team Academy</span>
          <span>Commercial Management System</span>
        </footer>
      </main>

      {showCustomerForm && (
        <div className="modal-backdrop">
          <form className="customer-modal" onSubmit={addCustomer}>
            <div className="modal-heading">
              <div>
                <h2>Add New Customer</h2>
                <p>Enter the customer information below.</p>
              </div>
              <button type="button" className="icon-button"
                onClick={() => setShowCustomerForm(false)}>
                <X size={20} />
              </button>
            </div>

            <label>Company Name *</label>
            <input required value={company}
              onChange={e => setCompany(e.target.value)}
              placeholder="Enter company name" />

            <label>Contact Person *</label>
            <input required value={contact}
              onChange={e => setContact(e.target.value)}
              placeholder="Enter contact person" />

            <label>Email Address</label>
            <input type="email" value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter email address" />

            <label>Country</label>
            <select value={country} onChange={e => setCountry(e.target.value)}>
              <option>Qatar</option>
              <option>Saudi Arabia</option>
              <option>United Arab Emirates</option>
              <option>Bahrain</option>
              <option>Oman</option>
              <option>Kuwait</option>
              <option>India</option>
              <option>Other</option>
            </select>

            <div className="modal-actions">
              <button type="button" className="secondary-button"
                onClick={() => setShowCustomerForm(false)}>Cancel</button>
              <button type="submit" className="primary-button">
                <Plus size={17} /> Save Customer
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  )
}

function CustomerTable({ customers }: { customers: Customer[] }) {
  if (!customers.length) {
    return <div className="no-records">No matching customers found.</div>
  }

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>COMPANY</th>
            <th>CONTACT PERSON</th>
            <th>EMAIL</th>
            <th>COUNTRY</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(customer => (
            <tr key={customer.id}>
              <td><strong>{customer.company}</strong></td>
              <td>{customer.contact}</td>
              <td>{customer.email || '—'}</td>
              <td>{customer.country}</td>
              <td><span className="status-badge"><CircleCheck size={13} /> Active</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Placeholder({
  icon,
  title,
  description
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <section className="panel empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="coming-soon"><Clock size={14} /> Development module</span>
    </section>
  )
}

export default App
