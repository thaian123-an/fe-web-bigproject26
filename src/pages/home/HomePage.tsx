import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

type Lang = "EN" | "VI";

type ViewKey =
  | "dashboard"
  | "contacts"
  | "contactDetail"
  | "addContact"
  | "upload"
  | "settings"
  | "digitalCard"
  | "editProfile";

type IconName =
  | "home"
  | "users"
  | "upload"
  | "card"
  | "settings"
  | "logout"
  | "search"
  | "bell"
  | "mail"
  | "phone"
  | "location"
  | "clock"
  | "bookmark"
  | "share"
  | "edit"
  | "globe"
  | "back"
  | "shield"
  | "help"
  | "copy"
  | "qr";

type UIText = Record<keyof typeof uiText.EN, string>;

type ContactItem = {
  id: number;
  name: string;
  title: string;
  company: string;
  date: string;
  phone?: string;
  email?: string;
  website?: string;
  address?: string;
  aiSummary?: string;
  tags?: string[];
  highlights?: string[];
  event?: string;
  contextLocation?: string;
  contextDate?: string;
};

const uiText = {
  EN: {
    dashboard: "Dashboard",
    contacts: "Contacts",
    upload: "Scan & Upload",
    uploadTitle: "Upload business card",
    uploadSubtitle: "Upload front and back card images. This web mockup does not use camera.",
    frontSide: "Front side",
    backSide: "Back side",
    chooseImage: "Choose image",
    changeImage: "Change image",
    sampleCards: "Sample cards",
    extractInformation: "Extract information",
    extracting: "Extracting...",
    extractedInformation: "Extracted information",
    extractionHint: "Choose or upload a card image, then extract mock information for demo.",
    reviewAndSave: "Review & save contact",
    uploadSaved: "Contact saved from uploaded card.",
    cardType: "Card source",
    frontRequired: "Please upload or choose a front card image first.",
    saved: "Saved Cards",
    settings: "Settings",
    logout: "Log Out",
    search: "Search contacts, companies, tags...",
    welcomeTitle: "Welcome back, David",
    welcomeSubtitle: "Here's what's happening with your network today.",
    totalContacts: "Total Contacts",
    totalContactsSub: "↑ 12% from last month",
    pendingReview: "Pending Review",
    pendingReviewSub: "Needs your attention",
    uploadedThisWeek: "Uploaded This Week",
    uploadedThisWeekSub: "↑ 8 from last week",
    savedCards: "Saved Cards",
    savedCardsSub: "Total saved",
    recentContacts: "Recent Contacts",
    viewAll: "View all",
    notifications: "Notifications",
    noticeOne: "3 cards need review",
    noticeTwo: "8 cards uploaded this week",
    markAsRead: "Mark as read",
    profileMenu: "Profile menu",
    viewDigitalCard: "View Digital Card",
    editProfile: "Edit Profile",
    myDigitalCard: "My Digital Card",
    digitalCardTitle: "Digital Card",
    edit: "Edit",
    share: "Share",
    shareCard: "Share card",
    publicLink: "Public link",
    qrCode: "QR Code",
    visible: "Your card is visible to everyone.",
    profile: "Profile",
    yourName: "Your Name",
    yourTitle: "Your Title",
    yourCompany: "Your Company",
    notification: "Notifications",
    privacy: "Privacy",
    privacyDesc: "Profile visibility and card access",
    help: "Help",
    helpDesc: "Guides, support, and app version",
    on: "On",
    version: "Cardly v1.0",
    fullName: "Full name",
    title: "Title",
    company: "Company",
    mobile: "Mobile number",
    email: "Email",
    website: "Website",
    linkedin: "LinkedIn",
    cardUrl: "Card URL",
    bio: "Bio",
    shortBio: "Add a short bio about yourself...",
    highlightOne: "Highlight 1",
    highlightTwo: "Highlight 2",
    highlightThree: "Highlight 3",
    saveChanges: "Save changes",
    addContact: "Add contact",
    saveContact: "Save contact",
    searchContacts: "Search by name, company, keyword...",
    contactDetails: "Contact details",
    selectedContact: "Select a contact to preview details.",
    contactAdded: "Contact saved successfully.",
    requiredName: "Please enter full name before saving.",
    address: "Address",
    noContactResults: "No contacts found.",
    aiSummary: "AI Summary",
    keywords: "Keywords",
    highlights: "Highlights",
    context: "Context",
    event: "Event",
    locationLabel: "Location",
    dateLabel: "Date",
    deleteContact: "Delete contact",
    call: "Call",
    web: "Web",
    contactDeleted: "Contact deleted successfully.",
    placeholder:
      "This mockup focuses on the dashboard layout first. This page can be built next.",
  },
  VI: {
    dashboard: "Trang chủ",
    contacts: "Liên hệ",
    upload: "Quét & tải lên",
    uploadTitle: "Tải ảnh danh thiếp",
    uploadSubtitle: "Tải ảnh mặt trước và mặt sau danh thiếp. Bản web mockup không dùng camera.",
    frontSide: "Mặt trước",
    backSide: "Mặt sau",
    chooseImage: "Chọn ảnh",
    changeImage: "Đổi ảnh",
    sampleCards: "Danh thiếp mẫu",
    extractInformation: "Trích xuất thông tin",
    extracting: "Đang trích xuất...",
    extractedInformation: "Thông tin đã trích xuất",
    extractionHint: "Chọn hoặc tải ảnh danh thiếp, sau đó trích xuất thông tin giả lập để demo.",
    reviewAndSave: "Kiểm tra & lưu liên hệ",
    uploadSaved: "Đã lưu liên hệ từ ảnh danh thiếp.",
    cardType: "Nguồn danh thiếp",
    frontRequired: "Vui lòng tải hoặc chọn ảnh mặt trước trước.",
    saved: "Danh thiếp đã lưu",
    settings: "Cài đặt",
    logout: "Đăng xuất",
    search: "Tìm liên hệ, công ty, thẻ...",
    welcomeTitle: "Chào mừng trở lại, David",
    welcomeSubtitle: "Đây là tình hình mạng lưới liên hệ của bạn hôm nay.",
    totalContacts: "Tổng liên hệ",
    totalContactsSub: "↑ 12% so với tháng trước",
    pendingReview: "Cần kiểm tra",
    pendingReviewSub: "Cần bạn xem lại",
    uploadedThisWeek: "Đã tải lên tuần này",
    uploadedThisWeekSub: "↑ 8 so với tuần trước",
    savedCards: "Danh thiếp đã lưu",
    savedCardsSub: "Tổng đã lưu",
    recentContacts: "Liên hệ gần đây",
    viewAll: "Xem tất cả",
    notifications: "Thông báo",
    noticeOne: "3 danh thiếp cần kiểm tra",
    noticeTwo: "8 danh thiếp đã tải lên tuần này",
    markAsRead: "Đánh dấu đã đọc",
    profileMenu: "Menu hồ sơ",
    viewDigitalCard: "Xem danh thiếp số",
    editProfile: "Chỉnh sửa hồ sơ",
    myDigitalCard: "Danh thiếp của tôi",
    digitalCardTitle: "Danh thiếp số",
    edit: "Chỉnh sửa",
    share: "Chia sẻ",
    shareCard: "Chia sẻ danh thiếp",
    publicLink: "Link công khai",
    qrCode: "QR Code",
    visible: "Danh thiếp của bạn đang hiển thị với mọi người.",
    profile: "Hồ sơ",
    yourName: "Your Name",
    yourTitle: "Your Title",
    yourCompany: "Your Company",
    notification: "Thông báo",
    privacy: "Quyền riêng tư",
    privacyDesc: "Quyền hiển thị hồ sơ và danh thiếp",
    help: "Trợ giúp",
    helpDesc: "Hướng dẫn, hỗ trợ và phiên bản ứng dụng",
    on: "Bật",
    version: "Cardly v1.0",
    fullName: "Họ và tên",
    title: "Chức vụ",
    company: "Công ty",
    mobile: "Số điện thoại",
    email: "Email",
    website: "Website",
    linkedin: "LinkedIn",
    cardUrl: "URL danh thiếp",
    bio: "Bio",
    shortBio: "Thêm mô tả ngắn về bản thân...",
    highlightOne: "Điểm nổi bật 1",
    highlightTwo: "Điểm nổi bật 2",
    highlightThree: "Điểm nổi bật 3",
    saveChanges: "Lưu thay đổi",
    addContact: "Thêm liên hệ",
    saveContact: "Lưu liên hệ",
    searchContacts: "Tìm theo tên, công ty, từ khóa...",
    contactDetails: "Chi tiết liên hệ",
    selectedContact: "Chọn một liên hệ để xem thông tin.",
    contactAdded: "Đã lưu liên hệ thành công.",
    requiredName: "Vui lòng nhập họ và tên trước khi lưu.",
    address: "Địa chỉ",
    noContactResults: "Không tìm thấy liên hệ.",
    aiSummary: "Tóm tắt AI",
    keywords: "Từ khóa",
    highlights: "Điểm nổi bật",
    context: "Ngữ cảnh",
    event: "Sự kiện",
    locationLabel: "Địa điểm",
    dateLabel: "Ngày",
    deleteContact: "Xóa liên hệ",
    call: "Gọi",
    web: "Web",
    contactDeleted: "Đã xóa liên hệ thành công.",
    placeholder:
      "Mockup này đang tập trung hoàn thiện bố cục Dashboard trước. Trang này có thể xây tiếp sau.",
  },
} as const;

const contacts: ContactItem[] = [
  {
    id: 1,
    name: "Sophia Nguyen",
    title: "Marketing Director",
    company: "BrightWave Media",
    date: "May 20, 2026",
    phone: "+84 912 345 678",
    email: "sophia.nguyen@brightwave.vn",
    website: "brightwave.vn",
    address: "600 Nguyen Van Cu Street, Can Tho",
  },
  {
    id: 2,
    name: "James Lee",
    title: "Co-Founder & CEO",
    company: "TechNova Labs",
    date: "May 19, 2026",
    phone: "+84 903 334 966",
    email: "james.lee@technova.vn",
    website: "technova.vn",
    address: "An Binh Ward, Ninh Kieu District, Can Tho",
  },
  {
    id: 3,
    name: "Emily Carter",
    title: "Sales Manager",
    company: "Vertex Solutions",
    date: "May 18, 2026",
    phone: "+84 888 494 588",
    email: "emily.carter@vertex.vn",
    website: "vertex.vn",
    address: "Cai Khe Ward, Can Tho City",
  },
  {
    id: 4,
    name: "Michael Kim",
    title: "Product Lead",
    company: "Innovatech",
    date: "May 17, 2026",
    phone: "+84 372 455 599",
    email: "michael.kim@innovatech.vn",
    website: "innovatech.vn",
    address: "Cai Rang Ward, Can Tho",
  },
];

function Icon({ name }: { name: IconName }) {
  const icons: Record<IconName, ReactNode> = {
    home: <path d="M3 10.8 12 3l9 7.8V21h-6v-6H9v6H3V10.8Z" />,
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
        <circle cx="9.5" cy="7" r="4" />
        <path d="M21 21v-2a3.5 3.5 0 0 0-2.6-3.4" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V4" />
        <path d="m7 9 5-5 5 5" />
        <path d="M20 16.5a4.5 4.5 0 0 1-4.5 4.5h-7A5.5 5.5 0 0 1 7 10.2" />
      </>
    ),
    card: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M3 10h18" />
        <path d="M7 15h4" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1a8 8 0 0 0-1.8-1L14.4 3h-4.8l-.4 3.1a8 8 0 0 0-1.8 1l-2.4-1-2 3.4 2 1.5a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a8 8 0 0 0 1.8 1l.4 3.1h4.8l.4-3.1a8 8 0 0 0 1.8-1l2.4 1 2-3.4-2-1.5c.1-.3.1-.7.1-1Z" />
      </>
    ),
    logout: (
      <>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <path d="M16 17l5-5-5-5" />
        <path d="M21 12H9" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M13.7 21a2 2 0 0 1-3.4 0" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.45 2.1L8 9.7a16 16 0 0 0 6.3 6.3l1.3-1.3a2 2 0 0 1 2.1-.45c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    bookmark: <path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1Z" />,
    share: (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="M8.6 13.5 15.4 17.5" />
        <path d="M15.4 6.5 8.6 10.5" />
      </>
    ),
    edit: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 0 20" />
        <path d="M12 2a15.3 15.3 0 0 0 0 20" />
      </>
    ),
    back: <path d="M19 12H5M12 19l-7-7 7-7" />,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
    help: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.1 9a3 3 0 1 1 5.8 1c0 2-3 2.2-3 4" />
        <path d="M12 17h.01" />
      </>
    ),
    copy: (
      <>
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <rect x="2" y="2" width="13" height="13" rx="2" />
      </>
    ),
    qr: (
      <>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <path d="M14 14h2v2h-2zM18 14h3v3M14 18h3v3M20 20h1" />
      </>
    ),
  };

  return (
    <svg className="cd-icon" viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Sidebar({
  activeView,
  onChangeView,
  onLogout,
  t,
}: {
  activeView: ViewKey;
  onChangeView: (view: ViewKey) => void;
  onLogout: () => void;
  t: UIText;
}) {
  const items: Array<{ key: ViewKey; label: string; icon: IconName }> = [
    { key: "dashboard", label: t.dashboard, icon: "home" },
    { key: "contacts", label: t.contacts, icon: "users" },
    { key: "upload", label: t.upload, icon: "upload" },
    { key: "settings", label: t.settings, icon: "settings" },
  ];

  return (
    <aside className="cd-sidebar">
      <div className="cd-brand">
        <div className="cd-brand-mark">C</div>
        <div>
          <strong>Cardly</strong>
          <span>Business Card Manager</span>
        </div>
      </div>

      <nav className="cd-nav">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            className={activeView === item.key ? "active" : ""}
            onClick={() => onChangeView(item.key)}
          >
            <Icon name={item.icon} />
            {item.label}
          </button>
        ))}
      </nav>

      <button type="button" className="cd-logout" onClick={onLogout}>
        <Icon name="logout" />
        {t.logout}
      </button>
    </aside>
  );
}

function MiniCardPreview() {
  return (
    <div className="cd-mini-card">
      <div className="cd-mini-arrow" />
      <div className="cd-mini-top">
        <div className="cd-avatar dark">DA</div>
        <div>
          <strong>David Anderson</strong>
          <span>Business Development Manager</span>
          <span>Cardly Solutions</span>
        </div>
      </div>

      <div className="cd-mini-info">
        <p>
          <Icon name="mail" /> david.anderson@cardly.com
        </p>
        <p>
          <Icon name="phone" /> +1 (415) 555-0188
        </p>
        <p>
          <Icon name="location" /> 123 Market Street, Suite 500
        </p>
      </div>
    </div>
  );
}

function ProfileMenu({
  t,
  onViewCard,
  onEditProfile,
  onSettings,
  onLogout,
}: {
  t: UIText;
  onViewCard: () => void;
  onEditProfile: () => void;
  onSettings: () => void;
  onLogout: () => void;
}) {
  return (
    <div className="cd-profile-menu">
      <button type="button" onClick={onViewCard}>
        <Icon name="card" /> {t.viewDigitalCard}
      </button>
      <button type="button" onClick={onEditProfile}>
        <Icon name="edit" /> {t.editProfile}
      </button>
      <button type="button" onClick={onSettings}>
        <Icon name="settings" /> {t.settings}
      </button>
      <button type="button" className="danger" onClick={onLogout}>
        <Icon name="logout" /> {t.logout}
      </button>
    </div>
  );
}

function TopBar({
  language,
  onChangeLanguage,
  onOpenCard,
  onEditProfile,
  onOpenSettings,
  onLogout,
  t,
}: {
  language: Lang;
  onChangeLanguage: (lang: Lang) => void;
  onOpenCard: () => void;
  onEditProfile: () => void;
  onOpenSettings: () => void;
  onLogout: () => void;
  t: UIText;
}) {
  const [avatarHovered, setAvatarHovered] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  return (
    <header className="cd-topbar">
      <div className="cd-search">
        <Icon name="search" />
        <input placeholder={t.search} />
      </div>

      <div className="cd-top-actions">
        <div className="cd-lang">
          <button
            type="button"
            className={language === "EN" ? "active" : ""}
            onClick={() => onChangeLanguage("EN")}
          >
            EN
          </button>
          <span>|</span>
          <button
            type="button"
            className={language === "VI" ? "active" : ""}
            onClick={() => onChangeLanguage("VI")}
          >
            VI
          </button>
        </div>

        <div className="cd-notification-wrap">
          <button
            type="button"
            className="cd-bell"
            onClick={() => setNotificationOpen((current) => !current)}
          >
            <Icon name="bell" />
            <em />
          </button>

          {notificationOpen && (
            <div className="cd-notification-popover">
              <strong>{t.notifications}</strong>
              <p>{t.noticeOne}</p>
              <p>{t.noticeTwo}</p>
              <button type="button" onClick={() => setNotificationOpen(false)}>
                {t.markAsRead}
              </button>
            </div>
          )}
        </div>

        <div
          className="cd-avatar-wrap"
          onMouseEnter={() => setAvatarHovered(true)}
          onMouseLeave={() => setAvatarHovered(false)}
        >
          <button
            type="button"
            className="cd-user-avatar"
            onClick={() => setProfileMenuOpen((current) => !current)}
          >
            DA
          </button>
          <span className="cd-caret">⌃</span>

          {avatarHovered && !profileMenuOpen && <MiniCardPreview />}

          {profileMenuOpen && (
            <ProfileMenu
              t={t}
              onViewCard={() => {
                setProfileMenuOpen(false);
                onOpenCard();
              }}
              onEditProfile={() => {
                setProfileMenuOpen(false);
                onEditProfile();
              }}
              onSettings={() => {
                setProfileMenuOpen(false);
                onOpenSettings();
              }}
              onLogout={onLogout}
            />
          )}
        </div>
      </div>
    </header>
  );
}

function DashboardPage({
  t,
  contacts,
  onViewAll,
  onViewContact,
  onDeleteContact,
}: {
  t: UIText;
  contacts: ContactItem[];
  onViewAll: () => void;
  onViewContact: (contactId: number) => void;
  onDeleteContact: (contactId: number) => void;
}) {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const recentContacts = contacts.slice(0, 6);

  return (
    <div className="cd-dashboard">
      <section className="cd-welcome">
        <div>
          <h1>{t.welcomeTitle}</h1>
          <p>{t.welcomeSubtitle}</p>
        </div>

        <div className="cd-welcome-art">
          <div className="cd-art-circle big" />
          <div className="cd-art-circle small" />
          <div className="cd-floating-card">
            <span />
            <strong />
            <em />
          </div>
        </div>
      </section>

      <section className="cd-stat-grid">
        {[
          [t.totalContacts, "1,248", t.totalContactsSub, "users", "blue"],
          [t.pendingReview, "36", t.pendingReviewSub, "clock", "orange"],
          [t.uploadedThisWeek, "28", t.uploadedThisWeekSub, "upload", "green"],
          [t.savedCards, "156", t.savedCardsSub, "bookmark", "purple"],
        ].map(([label, value, sub, icon, tone]) => (
          <div className="cd-stat-card" key={label}>
            <div className={`cd-stat-icon ${tone}`}>
              <Icon name={icon as IconName} />
            </div>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
              <small className={tone}>{sub}</small>
            </div>
          </div>
        ))}
      </section>

      <section className="cd-panel cd-recent-panel">
        <div className="cd-panel-head">
          <h2>{t.recentContacts}</h2>
          <button type="button" onClick={onViewAll}>{t.viewAll}</button>
        </div>

        <div className="cd-contact-list">
          {recentContacts.map((contact) => (
            <article key={contact.id} className="cd-contact-row">
              <div className="cd-contact-avatar">{getInitials(contact.name)}</div>
              <div>
                <strong>{contact.name}</strong>
                <span>{contact.title}</span>
                <small>{contact.company}</small>
              </div>
              <time>{contact.date}</time>

              <div className="cd-row-menu-wrap">
                <button
                  type="button"
                  className="cd-row-menu-trigger"
                  aria-label="Contact actions"
                  onClick={(event) => {
                    event.stopPropagation();
                    setOpenMenuId((current) => current === contact.id ? null : contact.id);
                  }}
                >
                  ⋮
                </button>

                {openMenuId === contact.id && (
                  <div className="cd-row-menu">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenuId(null);
                        onViewContact(contact.id);
                      }}
                    >
                      <Icon name="users" />
                      {t.contactDetails}
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => {
                        setOpenMenuId(null);
                        onDeleteContact(contact.id);
                      }}
                    >
                      <Icon name="logout" />
                      {t.deleteContact}
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}


function groupContactsByInitial(items: ContactItem[]) {
  return items.reduce<Record<string, ContactItem[]>>((groups, contact) => {
    const firstLetter = contact.name.trim().charAt(0).toUpperCase() || "#";
    if (!groups[firstLetter]) groups[firstLetter] = [];
    groups[firstLetter].push(contact);
    return groups;
  }, {});
}

function ContactsPage({
  t,
  contacts,
  onAddContact,
  onViewContact,
  notice,
}: {
  t: UIText;
  contacts: ContactItem[];
  onAddContact: () => void;
  onViewContact: (contactId: number) => void;
  notice: string;
}) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(contacts[0]?.id ?? 0);

  const filteredContacts = contacts.filter((contact) => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return true;

    return [contact.name, contact.title, contact.company, contact.email, contact.phone]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(keyword));
  });

  const groupedContacts = groupContactsByInitial(filteredContacts);
  const selectedContact = contacts.find((contact) => contact.id === selectedId) ?? contacts[0];

  return (
    <section className="cd-page cd-contacts-page">
      <div className="cd-contacts-head">
        <div>
          <h1>{t.contacts}</h1>
          <p>{contacts.length} {t.contacts.toLowerCase()}</p>
        </div>

        <button type="button" onClick={onAddContact} aria-label={t.addContact}>
          +
        </button>
      </div>

      {notice && (
        <div className="cd-contact-alert">
          <strong>✓</strong>
          <span>{notice}</span>
        </div>
      )}

      <div className="cd-contacts-layout">
        <div className="cd-contacts-list-panel">
          <div className="cd-contacts-search">
            <Icon name="search" />
            <input
              value={query}
              placeholder={t.searchContacts}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="cd-alpha-list">
            {filteredContacts.length === 0 ? (
              <div className="cd-empty-contact">{t.noContactResults}</div>
            ) : (
              Object.keys(groupedContacts)
                .sort()
                .map((letter) => (
                  <div className="cd-alpha-group" key={letter}>
                    <div className="cd-alpha-letter">{letter}</div>
                    {groupedContacts[letter].map((contact) => (
                      <button
                        key={contact.id}
                        type="button"
                        className={`cd-contact-item ${selectedContact?.id === contact.id ? "active" : ""}`}
                        onMouseEnter={() => setSelectedId(contact.id)}
                        onFocus={() => setSelectedId(contact.id)}
                        onClick={() => onViewContact(contact.id)}
                      >
                        <div className="cd-contact-item-avatar">
                          <Icon name="users" />
                        </div>
                        <div>
                          <strong>{contact.name}</strong>
                          <span>{contact.title} • {contact.company}</span>
                        </div>
                        <em>›</em>
                      </button>
                    ))}
                  </div>
                ))
            )}
          </div>
        </div>

        <aside className="cd-contact-detail-panel">
          {selectedContact ? (
            <>
              <div className="cd-contact-detail-card">
                <div className="cd-contact-detail-avatar">{getInitials(selectedContact.name)}</div>
                <div>
                  <span>{t.contactDetails}</span>
                  <h2>{selectedContact.name}</h2>
                  <p>{selectedContact.title} • {selectedContact.company}</p>
                </div>
              </div>

              <div className="cd-contact-info-list">
                <p><Icon name="phone" /> {selectedContact.phone || "+84 000 000 000"}</p>
                <p><Icon name="mail" /> {selectedContact.email || "contact@example.com"}</p>
                <p><Icon name="globe" /> {selectedContact.website || "company.vn"}</p>
                <p><Icon name="location" /> {selectedContact.address || "Can Tho, Vietnam"}</p>
              </div>

              <button
                type="button"
                className="cd-view-contact-button"
                onClick={() => onViewContact(selectedContact.id)}
              >
                {t.contactDetails}
              </button>
            </>
          ) : (
            <div className="cd-empty-contact">{t.selectedContact}</div>
          )}
        </aside>
      </div>
    </section>
  );
}

function ContactDetailPage({
  t,
  contact,
  onBack,
  onDelete,
}: {
  t: UIText;
  contact: ContactItem;
  onBack: () => void;
  onDelete: (contactId: number) => void;
}) {
  const summary =
    contact.aiSummary ||
    "Marketing leader specializing in renewable energy sector. 8 years of experience building brands in the sustainability space. Driving digital transformation for GreenEnergy Co.";

  const tags = contact.tags || ["renewable energy", "marketing", "sustainability", "brand building"];
  const highlights = contact.highlights || [
    "Expert in solar energy policy",
    "Led 200% growth in brand awareness",
    "Top 50 Marketing Professionals Vietnam 2024",
  ];

  return (
    <section className="cd-page cd-contact-detail-page-full">
      <div className="cd-contact-detail-topbar">
        <button type="button" onClick={onBack} aria-label="Back">
          <Icon name="back" />
        </button>
        <h1>{t.contactDetails}</h1>
      </div>

      <div className="cd-contact-detail-full-scroll">
        <div className="cd-contact-hero">
          <div className="cd-contact-hero-avatar">{getInitials(contact.name)}</div>
          <h2>{contact.name}</h2>
          <p>{contact.title} • {contact.company}</p>

          <div className="cd-contact-actions">
            <button type="button"><Icon name="phone" /><span>{t.call}</span></button>
            <button type="button"><Icon name="mail" /><span>{t.email}</span></button>
            <button type="button" className="active"><span className="cd-linkedin-icon">in</span><span>{t.linkedin}</span></button>
            <button type="button"><Icon name="globe" /><span>{t.web}</span></button>
          </div>
        </div>

        <div className="cd-contact-detail-grid-full">
          <div className="cd-contact-main-column">
            <div className="cd-detail-section compact">
              <span>{t.mobile}</span>
              <p>{contact.phone || "+84 935 678 901"}</p>
            </div>

            <div className="cd-detail-section compact">
              <span>{t.email}</span>
              <p>{contact.email || "b.tran@greenenergy.vn"}</p>
            </div>

            <div className="cd-detail-section compact with-icon">
              <Icon name="location" />
              <div>
                <span>{t.address}</span>
                <p>{contact.address || "25 Ly Thuong Kiet, Hanoi"}</p>
              </div>
            </div>

            <div className="cd-detail-section">
              <h3><span className="spark">✨</span>{t.aiSummary}</h3>
              <p>{summary}</p>
            </div>
          </div>

          <aside className="cd-contact-side-column">
            <div className="cd-detail-section">
              <h3><span className="tag-icon">◇</span>{t.keywords}</h3>
              <div className="cd-keyword-list">
                {tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>

            <div className="cd-detail-section">
              <h3><span className="star-icon">☆</span>{t.highlights}</h3>
              <ul className="cd-highlight-list">
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>

            <div className="cd-detail-section">
              <h3><Icon name="clock" />{t.context}</h3>
              <div className="cd-context-list">
                <p><strong>{t.event}</strong><span>{contact.event || "Green Business Forum"}</span></p>
                <p><strong>{t.locationLabel}</strong><span>{contact.contextLocation || "Hanoi"}</span></p>
                <p><strong>{t.dateLabel}</strong><span>{contact.contextDate || "2024-11-20"}</span></p>
              </div>
            </div>

          </aside>

          <button type="button" className="cd-delete-contact-button" onClick={() => onDelete(contact.id)}>
            <Icon name="logout" /> {t.deleteContact}
          </button>
        </div>
      </div>
    </section>
  );
}

function AddContactPage({
  t,
  onBack,
  onSave,
}: {
  t: UIText;
  onBack: () => void;
  onSave: (contact: Omit<ContactItem, "id" | "date">) => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    company: "",
    phone: "",
    email: "",
    website: "",
    address: "",
  });
  const [error, setError] = useState("");

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    if (error) setError("");
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      setError(t.requiredName);
      return;
    }

    onSave({
      name: formData.name.trim(),
      title: formData.title.trim() || "Contact",
      company: formData.company.trim() || "Company",
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      website: formData.website.trim(),
      address: formData.address.trim(),
    });
  };

  const fields: Array<{
    key: keyof typeof formData;
    label: string;
    placeholder: string;
  }> = [
    { key: "name", label: `${t.fullName} *`, placeholder: "Nguyen Van A" },
    { key: "title", label: t.title, placeholder: "CEO" },
    { key: "company", label: t.company, placeholder: "TechStart Vietnam" },
    { key: "phone", label: t.mobile, placeholder: "+84 912 345 678" },
    { key: "email", label: t.email, placeholder: "a.nguyen@company.vn" },
    { key: "website", label: t.website, placeholder: "https://company.vn" },
    { key: "address", label: t.address, placeholder: "72 Le Thanh Ton, District 1" },
  ];

  return (
    <section className="cd-page cd-add-contact-page">
      <div className="cd-page-head cd-add-contact-head">
        <button type="button" onClick={onBack}>
          <Icon name="back" />
        </button>
        <div>
          <h1>{t.addContact}</h1>
        </div>
      </div>

      <div className="cd-add-contact-form">
        {fields.map((field) => (
          <label key={field.key}>
            <span>{field.label}</span>
            <input
              value={formData[field.key]}
              placeholder={field.placeholder}
              onChange={(event) => handleChange(field.key, event.target.value)}
            />
          </label>
        ))}
      </div>

      {error && <div className="cd-form-error">{error}</div>}

      <button
        type="button"
        className="cd-add-save-button"
        onClick={handleSave}
      >
        {t.saveContact}
      </button>
    </section>
  );
}

function DigitalCardPage({
  t,
  onBack,
  onEditProfile,
}: {
  t: UIText;
  onBack: () => void;
  onEditProfile: () => void;
}) {
  const [showQr, setShowQr] = useState(false);

  return (
    <section className="cd-page">
      <div className="cd-page-head">
        <button type="button" onClick={onBack}>
          <Icon name="back" />
        </button>

        <div>
          <h1>{t.digitalCardTitle}</h1>
          <p>{t.visible}</p>
        </div>

        <button type="button" className="cd-text-button" onClick={onEditProfile}>
          {t.edit}
        </button>
      </div>

      <div className="cd-digital-layout">
        <div className="cd-large-card">
          <div className="cd-large-avatar">YN</div>
          <div className="cd-large-rings" />

          <h2>{t.yourName}</h2>

          <p>
            {t.yourTitle} • {t.yourCompany}
          </p>

          <span>{t.shortBio}</span>

          <ul>
            <li>{t.highlightOne}</li>
            <li>{t.highlightTwo}</li>
            <li>{t.highlightThree}</li>
          </ul>

          <div className="cd-large-card-actions">
            <button type="button">
              <Icon name="phone" /> Phone
            </button>

            <button type="button">
              <Icon name="mail" /> Email
            </button>
          </div>
        </div>

        <aside className="cd-digital-side">
          <div className="cd-share-panel">
            <h2>{t.shareCard}</h2>

            <div className="cd-public-link">
              <div>
                <span>{t.publicLink}</span>
                <strong>cardly.me/yourname</strong>
              </div>

              <button type="button">
                <Icon name="copy" />
              </button>
            </div>

            <div className="cd-share-actions">
              <button type="button" onClick={() => setShowQr(false)}>
                <Icon name="share" /> {t.share}
              </button>

              <button
                type="button"
                className={`outline ${showQr ? "active" : ""}`}
                onClick={() => setShowQr((current) => !current)}
              >
                <Icon name="qr" /> {t.qrCode}
              </button>
            </div>

            {showQr && (
              <div className="cd-qr-preview">
                <div className="cd-qr-box">
                  <Icon name="qr" />
                </div>

                <div>
                  <strong>{t.qrCode}</strong>
                  <p>cardly.me/yourname</p>
                </div>
              </div>
            )}
          </div>

          <div className="cd-info-panel">
            <h3>{t.profile}</h3>

            <p>
              <Icon name="phone" /> +84 000 000 000
            </p>

            <p>
              <Icon name="mail" /> your@email.com
            </p>

            <p>
              <Icon name="globe" /> www.cardly.com
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function SettingsPage({
  t,
  onEditProfile,
}: {
  t: UIText;
  onEditProfile: () => void;
}) {
  return (
    <section className="cd-page cd-settings-page-clean">
      <div className="cd-settings-mobile-wrap">
        <div className="cd-settings-title">
          <h1>{t.settings}</h1>
        </div>

        <div className="cd-settings-profile-mobile">
          <div className="cd-settings-avatar">YN</div>

          <div className="cd-settings-profile-text">
            <h2>{t.yourName}</h2>
            <p>
              {t.yourTitle} • {t.yourCompany}
            </p>
          </div>

          <button type="button" onClick={onEditProfile}>
            <Icon name="edit" />
          </button>
        </div>

        <div className="cd-settings-menu-mobile">
          <button type="button" className="cd-settings-menu-item">
            <span>
              <Icon name="bell" />
            </span>

            <strong>{t.notification}</strong>

            <em>{t.on}</em>
          </button>

          <button type="button" className="cd-settings-menu-item">
            <span>
              <Icon name="shield" />
            </span>

            <strong>{t.privacy}</strong>

            <em>›</em>
          </button>

          <button type="button" className="cd-settings-menu-item">
            <span>
              <Icon name="help" />
            </span>

            <strong>{t.help}</strong>

            <em>›</em>
          </button>
        </div>

        <p className="cd-version clean">{t.version}</p>
      </div>
    </section>
  );
}

function EditProfilePage({
  t,
  onBack,
}: {
  t: UIText;
  onBack: () => void;
}) {
  const [formData, setFormData] = useState({
    fullName: t.yourName,
    title: t.yourTitle,
    company: t.yourCompany,
    mobile: "+84 000 000 000",
    email: "your@email.com",
    website: "",
    linkedin: "",
    cardUrl: "cardly.me/yourname",
    bio: t.shortBio,
  });

  const [successMessage, setSuccessMessage] = useState("");

  const isVietnamese = t.dashboard === "Trang chủ";

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));

    if (successMessage) {
      setSuccessMessage("");
    }
  };

  const handleSave = () => {
    setSuccessMessage(
      isVietnamese
        ? "Cập nhật hồ sơ thành công."
        : "Profile updated successfully."
    );

    window.setTimeout(() => {
      setSuccessMessage("");
    }, 2500);
  };

  const fields: Array<{
    key: keyof typeof formData;
    label: string;
    placeholder: string;
    large: boolean;
  }> = [
    {
      key: "fullName",
      label: t.fullName,
      placeholder: t.yourName,
      large: false,
    },
    {
      key: "title",
      label: t.title,
      placeholder: t.yourTitle,
      large: false,
    },
    {
      key: "company",
      label: t.company,
      placeholder: t.yourCompany,
      large: false,
    },
    {
      key: "mobile",
      label: t.mobile,
      placeholder: "+84 000 000 000",
      large: false,
    },
    {
      key: "email",
      label: t.email,
      placeholder: "your@email.com",
      large: false,
    },
    {
      key: "website",
      label: t.website,
      placeholder: "www.cardly.com",
      large: false,
    },
    {
      key: "linkedin",
      label: t.linkedin,
      placeholder: "linkedin.com/in/yourname",
      large: false,
    },
    {
      key: "cardUrl",
      label: t.cardUrl,
      placeholder: "cardly.me/yourname",
      large: false,
    },
    {
      key: "bio",
      label: t.bio,
      placeholder: t.shortBio,
      large: true,
    },
  ];

  return (
    <section className="cd-page scrollable">
      <div className="cd-page-head">
        <button type="button" onClick={onBack}>
          <Icon name="back" />
        </button>

        <div>
          <h1>{t.editProfile}</h1>
          <p>{t.profile}</p>
        </div>
      </div>

      {successMessage && (
        <div className="cd-save-alert">
          <strong>✓</strong>
          <span>{successMessage}</span>
        </div>
      )}

      <div className="cd-edit-form">
        {fields.map((field) => (
          <label key={field.key} className={field.large ? "large" : ""}>
            <span>{field.label}</span>

            {field.large ? (
              <textarea
                value={formData[field.key]}
                placeholder={field.placeholder}
                onChange={(event) =>
                  handleChange(field.key, event.target.value)
                }
              />
            ) : (
              <input
                value={formData[field.key]}
                placeholder={field.placeholder}
                onChange={(event) =>
                  handleChange(field.key, event.target.value)
                }
              />
            )}
          </label>
        ))}
      </div>

      <button type="button" className="cd-save-button" onClick={handleSave}>
        {t.saveChanges}
      </button>
    </section>
  );
}


type UploadSample = {
  id: string;
  label: string;
  front: string;
  back?: string;
  contact: Omit<ContactItem, "id" | "date">;
};

const uploadSamples: UploadSample[] = [
  {
    id: "victoria",
    label: "Victoria Can Tho Resort",
    front: "/mock-cards/victoria-front.jpg",
    back: "/mock-cards/victoria-back.jpg",
    contact: {
      name: "Vo Xuan Thu",
      title: "General Manager",
      company: "Victoria Can Tho Resort / TMG Hospitality",
      phone: "+84 918 749 592",
      email: "xuanthu.vo@tmgroup.vn",
      website: "victoriahotels.asia",
      address: "Cai Khe Ward, Ninh Kieu District, Can Tho City, Vietnam",
      aiSummary:
        "General Manager at Victoria Can Tho Resort and TMG Hospitality. Useful hotel and hospitality contact in Can Tho.",
      tags: ["hospitality", "resort", "management", "can tho"],
      highlights: ["General Manager at Victoria Can Tho Resort", "Hospitality leadership contact", "Located in Can Tho City"],
      event: "Business card scan",
      contextLocation: "Can Tho",
      contextDate: "Today",
    },
  },
  {
    id: "swinburne",
    label: "Swinburne Vietnam",
    front: "/mock-cards/swinburne-back.jpg",
    back: "/mock-cards/swinburne-front.jpg",
    contact: {
      name: "Nguyen Thi Ngoc Diep",
      title: "Director",
      company: "Swinburne Vietnam Alliance Program",
      phone: "+84 903 334 966",
      email: "DiepNTN12@fe.edu.vn",
      website: "swinburne-vn.edu.vn",
      address: "600 Nguyen Van Cu Street, An Binh Ward, Can Tho, Vietnam",
      aiSummary:
        "Director at Swinburne Vietnam Alliance Program. Education sector contact connected with FPT Education.",
      tags: ["education", "director", "swinburne", "fpt"],
      highlights: ["Director role", "Education partnership contact", "Can Tho campus"],
      event: "Business card scan",
      contextLocation: "Can Tho",
      contextDate: "Today",
    },
  },
  {
    id: "improbability",
    label: "The Improbability Company",
    front: "/mock-cards/improbability-back.jpg",
    back: "/mock-cards/improbability-front.jpg",
    contact: {
      name: "Tracy Le",
      title: "Chief Operating Officer",
      company: "The Improbability Company",
      phone: "+84 372 455 599",
      email: "tracy@theimprobability.co",
      website: "theimprobability.co",
      address: "218, 12th Street, Hong Loan 5C Residential, Cai Rang Ward, Can Tho, Vietnam",
      aiSummary:
        "Chief Operating Officer at The Improbability Company. Business operations contact based in Can Tho.",
      tags: ["operations", "coo", "startup", "business"],
      highlights: ["Chief Operating Officer", "Operations leadership", "Business contact in Can Tho"],
      event: "Business card scan",
      contextLocation: "Can Tho",
      contextDate: "Today",
    },
  },
  {
    id: "fpt",
    label: "FPT University Can Tho",
    front: "/mock-cards/fpt-back.jpg",
    back: "/mock-cards/fpt-front.jpg",
    contact: {
      name: "Le Thi Lam Tuyen",
      title: "Head of Corporate Relations Department",
      company: "FPT University Can Tho Campus",
      phone: "+84 888 494 588",
      email: "Tuyenlt12@fe.edu.vn",
      website: "cantho.fpt.edu.vn",
      address: "600 Nguyen Van Cu St., An Binh Ward, Ninh Kieu Dist., Cantho",
      aiSummary:
        "Corporate relations contact at FPT University Can Tho Campus. Useful for business collaboration and university partnership.",
      tags: ["fpt", "university", "corporate relations", "education"],
      highlights: ["Corporate relations lead", "FPT University Can Tho", "Partnership contact"],
      event: "Business card scan",
      contextLocation: "Can Tho",
      contextDate: "Today",
    },
  },
];

function UploadImageBox({
  title,
  image,
  onChange,
  t,
}: {
  title: string;
  image: string;
  onChange: (image: string) => void;
  t: UIText;
}) {
  const inputId = `${title.replace(/\s+/g, "-").toLowerCase()}-upload`;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={`cd-upload-image-box ${image ? "has-image" : ""}`}>
      <div className="cd-upload-image-head">
        <strong>{title}</strong>
        <label htmlFor={inputId}>{image ? t.changeImage : t.chooseImage}</label>
        <input id={inputId} type="file" accept="image/*" onChange={handleFileChange} />
      </div>

      {image ? (
        <img src={image} alt={title} onError={(event) => { if (image.endsWith(".jpg")) event.currentTarget.src = image.replace(".jpg", ".png"); }} />
      ) : (
        <div className="cd-upload-empty-preview">
          <Icon name="upload" />
          <span>{t.chooseImage}</span>
        </div>
      )}
    </div>
  );
}

function UploadPage({
  t,
  onSaveContact,
}: {
  t: UIText;
  onSaveContact: (contact: Omit<ContactItem, "id" | "date">) => void;
}) {
  const [frontImage, setFrontImage] = useState("");
  const [backImage, setBackImage] = useState("");
  const [selectedSampleId, setSelectedSampleId] = useState(uploadSamples[0].id);
  const [extractedContact, setExtractedContact] = useState<Omit<ContactItem, "id" | "date"> | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [notice, setNotice] = useState("");

  const selectedSample =
    uploadSamples.find((sample) => sample.id === selectedSampleId) ?? uploadSamples[0];

  const chooseSample = (sample: UploadSample) => {
    setSelectedSampleId(sample.id);
    setFrontImage(sample.front);
    setBackImage(sample.back || "");
    setExtractedContact(null);
    setNotice("");
  };

  const handleExtract = () => {
    if (!frontImage) {
      setNotice(t.frontRequired);
      return;
    }

    setNotice("");
    setIsExtracting(true);

    window.setTimeout(() => {
      setExtractedContact(selectedSample.contact);
      setIsExtracting(false);
    }, 850);
  };

  const handleSave = () => {
    if (!extractedContact) return;
    onSaveContact(extractedContact);
  };

  return (
    <section className="cd-page cd-upload-page">
      <div className="cd-page-head no-back cd-upload-page-head">
        <div>
          <h1>{t.uploadTitle}</h1>
          <p>{t.uploadSubtitle}</p>
        </div>
      </div>

      <div className="cd-upload-layout">
        <div className="cd-upload-left">
          {notice && <div className="cd-upload-warning">{notice}</div>}

          <div className="cd-upload-sample-card">
            <div className="cd-upload-section-title">
              <h2>{t.sampleCards}</h2>
              <p>{t.extractionHint}</p>
            </div>

            <div className="cd-upload-samples">
              {uploadSamples.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  className={selectedSampleId === sample.id ? "active" : ""}
                  onClick={() => chooseSample(sample)}
                >
                  <img src={sample.front} alt={sample.label} onError={(event) => { event.currentTarget.src = sample.front.replace(".jpg", ".png"); }} />
                  <span>{sample.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="cd-upload-image-grid">
            <UploadImageBox title={t.frontSide} image={frontImage} onChange={setFrontImage} t={t} />
            <UploadImageBox title={t.backSide} image={backImage} onChange={setBackImage} t={t} />
          </div>
        </div>

        <aside className="cd-upload-right">
          <div className="cd-extract-card">
            <div className="cd-upload-section-title">
              <h2>{t.extractedInformation}</h2>
              <p>{extractedContact ? t.reviewAndSave : t.extractionHint}</p>
            </div>

            {extractedContact ? (
              <div className="cd-extracted-list">
                <div><span>{t.fullName}</span><strong>{extractedContact.name}</strong></div>
                <div><span>{t.title}</span><strong>{extractedContact.title}</strong></div>
                <div><span>{t.company}</span><strong>{extractedContact.company}</strong></div>
                <div><span>{t.mobile}</span><strong>{extractedContact.phone}</strong></div>
                <div><span>{t.email}</span><strong>{extractedContact.email}</strong></div>
                <div><span>{t.website}</span><strong>{extractedContact.website}</strong></div>
                <div className="wide"><span>{t.address}</span><strong>{extractedContact.address}</strong></div>
              </div>
            ) : (
              <div className="cd-extract-empty">
                <Icon name="card" />
                <strong>{t.extractedInformation}</strong>
                <p>{t.extractionHint}</p>
              </div>
            )}

            <div className="cd-upload-actions">
              <button type="button" onClick={handleExtract} disabled={isExtracting}>
                {isExtracting ? t.extracting : t.extractInformation}
              </button>
              <button type="button" className="save" onClick={handleSave} disabled={!extractedContact}>
                {t.saveContact}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function PlaceholderPage({ title, t }: { title: string; t: UIText }) {
  return (
    <section className="cd-page">
      <div className="cd-page-head no-back">
        <div>
          <h1>{title}</h1>
          <p>{t.placeholder}</p>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const navigate = useNavigate();

  const [activeView, setActiveView] = useState<ViewKey>("dashboard");
  const [previousView, setPreviousView] = useState<ViewKey>("dashboard");
  const [language, setLanguage] = useState<Lang>("EN");
  const [contactItems, setContactItems] = useState<ContactItem[]>(contacts);
  const [contactNotice, setContactNotice] = useState("");
  const [selectedContactId, setSelectedContactId] = useState<number>(contacts[0]?.id ?? 0);

  const t: UIText = uiText[language];

  const pageTitle = useMemo(() => {
    const labels: Record<ViewKey, string> = {
      dashboard: t.dashboard,
      contacts: t.contacts,
      contactDetail: t.contactDetails,
      addContact: t.addContact,
      upload: t.upload,
      settings: t.settings,
      digitalCard: t.digitalCardTitle,
      editProfile: t.editProfile,
    };

    return labels[activeView];
  }, [activeView, t]);

  const handleChangeView = (view: ViewKey) => {
    setContactNotice("");
    setActiveView(view);
  };

  const openDigitalCard = () => {
    setPreviousView(activeView === "editProfile" ? "dashboard" : activeView);
    setActiveView("digitalCard");
  };

  const openSettings = () => {
    setActiveView("settings");
  };

  const openEditProfile = () => {
    setPreviousView(activeView === "digitalCard" ? "digitalCard" : "settings");
    setActiveView("editProfile");
  };

  const handleBackFromCard = () => {
    setActiveView(previousView === "digitalCard" ? "dashboard" : previousView);
  };

  const handleBackFromEdit = () => {
    setActiveView(previousView);
  };

  const openAddContact = () => {
    setContactNotice("");
    setPreviousView("contacts");
    setActiveView("addContact");
  };

  const handleSaveContact = (contact: Omit<ContactItem, "id" | "date">) => {
    const newContact: ContactItem = {
      ...contact,
      id: Date.now(),
      date: "Just now",
    };

    setContactItems((current) => [newContact, ...current]);
    setContactNotice(t.contactAdded);
    setActiveView("contacts");
  };

  const handleBackFromAddContact = () => {
    setActiveView("contacts");
  };

  const openContactDetail = (contactId: number) => {
    setSelectedContactId(contactId);
    setPreviousView("contacts");
    setActiveView("contactDetail");
  };

  const handleBackFromContactDetail = () => {
    setActiveView("contacts");
  };

  const handleDeleteContact = (contactId: number) => {
    setContactItems((current) => current.filter((contact) => contact.id !== contactId));
    setContactNotice(t.contactDeleted);
    setActiveView("contacts");
  };

  const selectedContact =
    contactItems.find((contact) => contact.id === selectedContactId) ?? contactItems[0];

  const handleLogout = () => {
    localStorage.removeItem("cardly_token");
    localStorage.removeItem("cardly_user");
    navigate("/login", { replace: true });
  };

  return (
    <div className={`cd-shell lang-${language.toLowerCase()}`}>
      <Sidebar
        activeView={activeView}
        onChangeView={handleChangeView}
        onLogout={handleLogout}
        t={t}
      />

      <main className="cd-main">
        <TopBar
          language={language}
          onChangeLanguage={setLanguage}
          onOpenCard={openDigitalCard}
          onEditProfile={openEditProfile}
          onOpenSettings={openSettings}
          onLogout={handleLogout}
          t={t}
        />

        {activeView === "dashboard" ? (
          <DashboardPage
            t={t}
            contacts={contactItems}
            onViewAll={() => setActiveView("contacts")}
            onViewContact={openContactDetail}
            onDeleteContact={(contactId) => {
              setContactItems((current) => current.filter((contact) => contact.id !== contactId));
              setContactNotice(t.contactDeleted);
            }}
          />
        ) : activeView === "contacts" ? (
          <ContactsPage
            t={t}
            contacts={contactItems}
            onAddContact={openAddContact}
            onViewContact={openContactDetail}
            notice={contactNotice}
          />
        ) : activeView === "contactDetail" && selectedContact ? (
          <ContactDetailPage
            t={t}
            contact={selectedContact}
            onBack={handleBackFromContactDetail}
            onDelete={handleDeleteContact}
          />
        ) : activeView === "addContact" ? (
          <AddContactPage
            t={t}
            onBack={handleBackFromAddContact}
            onSave={handleSaveContact}
          />
        ) : activeView === "upload" ? (
          <UploadPage t={t} onSaveContact={handleSaveContact} />
        ) : activeView === "digitalCard" ? (
          <DigitalCardPage
            t={t}
            onBack={handleBackFromCard}
            onEditProfile={openEditProfile}
          />
        ) : activeView === "settings" ? (
          <SettingsPage t={t} onEditProfile={openEditProfile} />
        ) : activeView === "editProfile" ? (
          <EditProfilePage t={t} onBack={handleBackFromEdit} />
        ) : (
          <PlaceholderPage title={pageTitle} t={t} />
        )}
      </main>
    </div>
  );
}